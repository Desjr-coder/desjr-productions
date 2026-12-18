# Desjr Productions website

A responsive starter website built with HTML, CSS and JavaScript.

## Project structure
- `index.html` — homepage
- `styles.css` — all website styling
- `script.js` — navigation menu and footer year
- `bookings/index.html` — dedicated booking page
- `bookings/booking.js` — booking form to WhatsApp
- `assets/desjr-productions-logo.png` — official Desjr Productions logo

## Open in Visual Studio Code
1. Extract the ZIP file.
2. In VS Code choose **File → Open Folder** and select `desjr_productions_website`.
3. Install the **Live Server** extension.
4. Right-click `index.html` and choose **Open with Live Server**.

## Important customisation
- The official logo is stored at `assets/desjr-productions-logo.png` and used in both HTML files.
- The booking WhatsApp number is currently set to `254707936279` in `bookings/booking.js` (the same contact supplied for Desjr Productions).
- Email and social links are in `index.html` and `bookings/index.html`.
- Update service descriptions, portfolio panels and contact details whenever needed.

## How bookings work
This is a front-end website. The booking form validates the required fields and opens WhatsApp with a pre-filled enquiry. The visitor must press **Send** in WhatsApp. It does not yet save bookings to a private database or send automatic email confirmations.

## Publishing
You can publish this static site using GitHub Pages, Netlify or another static website host. For a database-backed booking dashboard, admin login, automatic email notifications and saved booking records, add a backend such as Supabase or a server/API before launch.
