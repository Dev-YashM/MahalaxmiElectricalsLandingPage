# Mahalaxmi Electricals – Landing Page

A modern, premium, fully responsive React landing page for **MAHALAXMI ELECTRICALS**, highlighting cooler rentals & sales and promoting the mobile app.

## Tech Stack

- **React** (Vite)
- **Tailwind CSS** (summer theme: orange, blue, white)
- **Framer Motion** (animations)
- Mobile-first, production-ready structure

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer, WhatsApp floating button
│   └── sections/        # Hero, About, Cooler Rentals, Cooler Sales, etc.
├── App.jsx
├── main.jsx
└── index.css
```

## Sections

1. **Hero** – Summer & coolers focus, CTAs: Rent / Buy / Download App  
2. **About** – Mahalaxmi Electricals intro  
3. **Cooler Rentals** – Main highlight, benefits & CTA  
4. **Cooler Sales** – Benefits & CTA  
5. **Why Choose Us** – Affordable, fast delivery, trusted  
6. **App Promotion** – App download section with store links  
7. **Electrical Services** – Repair & components (smaller section)  
8. **Testimonials** – Customer quotes  
9. **Contact** – Call, WhatsApp, App, email  
10. **Footer** – Links and contact info  

## Customization

- **Phone / WhatsApp:** Update `+919876543210` in `Navbar.jsx`, `WhatsAppButton.jsx`, `Contact.jsx`, and `Footer.jsx` with your number (use country code, no `+` in WhatsApp link).
- **Email / Address:** Update `Footer.jsx` and `Contact.jsx` with your email and address.
- **App links:** Replace `#` in the App section (`AppPromotion.jsx`) with your App Store and Google Play URLs.
- **Hero image:** Replace the cooler placeholder in `Hero.jsx` with your image (e.g. `<img src="/cooler.jpg" alt="Air cooler" />`).

## Features

- Sticky navbar with smooth scroll
- Floating WhatsApp button
- Call Now in navbar and contact section
- Reusable components and clean folder structure
- Smooth scroll navigation (anchor links)
- Responsive and accessible markup
