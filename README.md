# BookMyShowcase

A small web application for booking event tickets.

## Features
- Booking form: name, event type and number of tickets
- Live total cost (subtotal, 18% GST and grand total) calculated with JavaScript
- JavaScript form validation with clear error messages
- Redirect to a ticket-style confirmation page after booking
- Responsive layout built with HTML, CSS Flexbox and Grid

## Built with
HTML, CSS and JavaScript only. No frameworks, libraries or backend.

## How to run
1. Download or clone this project.
2. Open `index.html` in any web browser.

## How to change events or prices
Edit the `PRICES` object at the top of `script.js`. If you add a new event,
also add it as an `<option>` in the dropdown in `index.html`.

## Files
- `index.html` - booking page
- `confirmation.html` - shown after booking
- `style.css` - all styling
- `script.js` - prices, live total, validation and confirmation logic
