# WeFun. WeTrip — Educational Field Trip Booking System
WeFun. WeTrip is an educational field trip booking system built with HTML, CSS, and JavaScript. Educators can preview destinations and packages, sign in to view booking history and edit profiles on a dashboard, and complete a 3-step reservation (Registration, Payment, Confirmation).
## Features
- **Landing Page (`index.html`)**
  - Hero section with a continuous slow typing animation and `BOOK NOW!` entry point to sign in.
  - **Destinations:** Photo and summary modals for *Campsite*, *Aviary Park*, *Climaco Freedom Park*, and *Museum*.
  - **Packages:** Rate and inclusion summaries for *Basic* (`₱ 50.00`), *Standard* (`₱ 100.00`), and *Premium* (`₱ 150.00`) field trip packages.
  - **Accounts & Contact:** Saved booking overview modal and social/contact links.
- **Sign In & Account Creation (`signin.html`)**
  - Toggle between **Sign In** and **Create Account** with password visibility toggle and `localStorage` session persistence.
- **Educator Dashboard (`dashboard.html`)**
  - **3-Line Toggleable Shortcut Sidebar:** Quick access to *Booking History*, *Start a Book*, *Profile & Password*, and *Logout*.
  - **Interactive Summary Boxes:** Clickable *Total Bookings*, *Latest Date Booked*, and *Latest Trip Schedule* cards that open detailed trip information modals.
  - **Booking History:** Displays date booked, reference ID, schedule, package, payment info, and notes.
  - **Profile & Password:** Edit name, email, school/organization, contact number, and update password.
- **3-Step Booking Form (`inquiry.html`) & Confirmation (`success.html`)**
  - **Step 1 — Registration:** Name, date, preset time slots (`7:00 AM to 3:00 PM`, `8:00 AM to 4:00 PM`, `9:00 AM to 5:00 PM`, or custom `Other`), email, service type, and request notes.
  - **Step 2 — Payment:** Account name, payment method (*Cash*, *E-wallets*, *Credit card*, *Bank Transfer*), and account number.
  - **Step 3 — Confirmation:** Full review of all entered details, 48-hour cancellation agreement, and booking submission.
  - **Success Page (`success.html`):** Displays confirmation status, booking reference number, and navigation back to home or dashboard.
## Project Structure
```text
educ-trip-system/
├── index.html          # Landing page
├── signin.html         # Educator sign-in & registration
├── dashboard.html      # Dashboard with collapsible sidebar, history & profile
├── inquiry.html        # 3-step booking inquiry form
├── success.html        # Booking confirmation page
├── css/
│   └── styles.css      # Shared layout, theme, and responsive styles
├── js/
│   └── app.js          # Application logic and localStorage persistence
└── images/             # Background and destination photos
```
## How to Run
1. Download or clone this repository.
2. Open `index.html` directly in your web browser (or serve the folder with any static web server).
## Tech Stack
- **HTML5**
- **CSS3**
- **JavaScript (Vanilla ES6+)** with browser `localStorage` for client-side state
Review loaded 
