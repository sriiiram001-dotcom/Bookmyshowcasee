/* ==========================================================
   BookMyShowcase - script.js
   1. Prices and helper functions
   2. Live booking summary
   3. Form validation and submit
   4. Confirmation page
   ========================================================== */

/* ---------- 1. Prices and helpers ---------- */

// All ticket prices in one place. Edit here to change prices.
const PRICES = {
  "Concert": 1500,
  "Movie": 250,
  "Stand-up Comedy": 600,
  "Sports Match": 1000,
  "Theatre Play": 400
};

const GST_RATE = 0.18; // 18% GST
const MAX_TICKETS = 10;

// Format a number as Indian rupees, e.g. 1500 -> ₹1,500.00
function formatRupees(amount) {
  return "\u20B9" + amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Work out all amounts for an event and ticket count
function calculateTotals(eventName, ticketCount) {
  const price = PRICES[eventName] || 0;
  const subtotal = price * ticketCount;
  const gst = subtotal * GST_RATE;
  return { price, subtotal, gst, total: subtotal + gst };
}

// A ticket count is valid when it is a whole number from 1 to 10
function isValidTicketCount(value) {
  const n = Number(value);
  return value !== "" && Number.isInteger(n) && n >= 1 && n <= MAX_TICKETS;
}


/* ---------- 2. Live booking summary ---------- */

const form = document.getElementById("bookingForm");

if (form) {
  const eventSelect = document.getElementById("event");
  const ticketsInput = document.getElementById("tickets");

  function updateSummary() {
    const eventName = eventSelect.value;
    const countValid = isValidTicketCount(ticketsInput.value);
    const ready = eventName !== "" && countValid;
    const count = ready ? Number(ticketsInput.value) : 0;
    const totals = ready ? calculateTotals(eventName, count) : calculateTotals("", 0);

    document.getElementById("sumPrice").textContent = formatRupees(totals.price);
    document.getElementById("sumTickets").textContent = count;
    document.getElementById("sumSubtotal").textContent = formatRupees(totals.subtotal);
    document.getElementById("sumGst").textContent = formatRupees(totals.gst);
    document.getElementById("sumTotal").textContent = formatRupees(totals.total);

    // Hint is shown only until a valid event and ticket count are chosen
    document.getElementById("summaryHint").hidden = ready;
  }

  // Update instantly on every change, no button needed
  eventSelect.addEventListener("change", updateSummary);
  ticketsInput.addEventListener("input", updateSummary);
  updateSummary();


  /* ---------- 3. Form validation and submit ---------- */

  // Each rule returns an error message, or "" when valid
  const rules = {
    name: (value) =>
      /^[A-Za-z ]{2,50}$/.test(value.trim())
        ? ""
        : "Enter your full name using letters only (2 to 50 characters).",

    event: (value) =>
      value !== "" ? "" : "Choose an event type.",

    tickets: (value) =>
      isValidTicketCount(value)
        ? ""
        : "Enter a whole number of tickets from 1 to " + MAX_TICKETS + "."
  };

  // Validate one field and update its message and border
  function validateField(id) {
    const input = document.getElementById(id);
    const message = rules[id](input.value);
    document.getElementById(id + "Error").textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    return message === "";
  }

  // Validate on blur, and re-validate while typing once a field is invalid
  Object.keys(rules).forEach((id) => {
    const input = document.getElementById(id);
    input.addEventListener("blur", () => validateField(id));
    input.addEventListener(id === "event" ? "change" : "input", () => {
      if (input.classList.contains("invalid")) validateField(id);
    });
  });

  // Submit
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // map() runs every check so all errors are shown at once
    const results = Object.keys(rules).map(validateField);

    // Stop if anything is invalid and focus the first problem
    if (results.includes(false)) {
      const firstInvalid = form.querySelector(".invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const eventName = eventSelect.value;
    const count = Number(ticketsInput.value);
    const totals = calculateTotals(eventName, count);

    // Save the booking and go to the confirmation page
    const booking = {
      bookingId: "BMS-" + Math.floor(100000 + Math.random() * 900000),
      name: document.getElementById("name").value.trim(),
      event: eventName,
      tickets: count,
      price: totals.price,
      subtotal: totals.subtotal,
      gst: totals.gst,
      total: totals.total
    };
    sessionStorage.setItem("bookMyShowcaseBooking", JSON.stringify(booking));
    window.location.href = "confirmation.html";
  });
}


/* ---------- 4. Confirmation page ---------- */

const ticketCard = document.getElementById("ticketCard");

if (ticketCard) {
  const message = document.getElementById("confirmMessage");
  const saved = sessionStorage.getItem("bookMyShowcaseBooking");

  if (!saved) {
    // Nothing was booked
    document.getElementById("confirmTitle").textContent = "No booking found";
    message.textContent = "No booking found. Please book a ticket first.";
    document.getElementById("anotherBtn").textContent = "Go to booking page";
  } else {
    const b = JSON.parse(saved);

    // textContent is used so user input can never run as HTML
    message.textContent = "Thank you, " + b.name + "! Your tickets are booked.";
    document.getElementById("tBookingId").textContent = b.bookingId;
    document.getElementById("tName").textContent = b.name;
    document.getElementById("tEvent").textContent = b.event;
    document.getElementById("tTickets").textContent = b.tickets;
    document.getElementById("tPrice").textContent = formatRupees(b.price);
    document.getElementById("tSubtotal").textContent = formatRupees(b.subtotal);
    document.getElementById("tGst").textContent = formatRupees(b.gst);
    document.getElementById("tTotal").textContent = formatRupees(b.total);
    ticketCard.hidden = false;
  }
}