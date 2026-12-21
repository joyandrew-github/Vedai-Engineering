# VEDAI ENGINEERING WORKS

Official business website for **VEDAI ENGINEERING WORKS**, an engineering workshop in Vedaraniam, Nagapattinam District, Tamil Nadu, India.

> **Precision Engineering. Reliable Workmanship.**

## Business Overview

- **Company Name:** VEDAI ENGINEERING WORKS
- **Proprietor:** S. P. Selvaraj
- **Primary Services:** Lathe Works, Welding Works
- **Engineering Categories:** Marine Engineering, General Engineering, Automobile Engineering
- **Address:** No. 19-A, Melamadavilagam, Vedaraniam - 614810, Nagapattinam District, Tamil Nadu, India
- **Contact Numbers:** `94434 10190`, `98653 26590`
- **Email:** `andrewjuliya190@gmail.com`

## Tech Stack

- **React 19** & **Vite**
- **JavaScript (ES Modules)**
- **Tailwind CSS v4**
- **React Router DOM**
- **Motion** (`motion/react`) & **GSAP**
- **Lucide React**
- **EmailJS** (`@emailjs/browser`)

## Features

- **5 Dedicated Pages:** Home (`/`), About (`/about`), Services (`/services`), Our Work (`/gallery`), and Contact (`/contact`) with SPA routing (`vercel.json`).
- **Bilingual Support (EN / தமிழ்):** Instant language switcher in the navigation bar with `localStorage` persistence and `Noto Sans Tamil` typography.
- **Hero Showcase:** Full-screen looping industrial background video (`/videos/vedai-industrial-hero.mp4`) with static poster fallback, `prefers-reduced-motion` support, and `<StrokeText />` heading animation.
- **Interactive Motion Components:** Morphing floating-pill scroll-spy `Navbar`, `<ScrollVelocity />` marquee ticker, scrolling gallery preview, gallery lightbox with keyboard navigation, and rotating-border contact form CTA.
- **Direct Contact Actions:** Click-to-call phone links, WhatsApp click-to-chat, Google Maps embed & directions link, and EmailJS-ready enquiry form with WhatsApp fallback when EmailJS credentials are not configured.

## Project Structure

```text
public/
  favicon.svg
  images/                  # Industrial photography & official logo assets
  videos/                  # Hero background MP4 video
src/
  components/
    BackToTop.jsx
    CTASection.jsx
    Footer.jsx
    Hero.jsx
    Navbar.jsx / Navbar.css
    PageLoader.jsx
    ScrollVelocity.jsx / ScrollVelocity.css
    ServiceCard.jsx
    StrokeText.jsx / StrokeText.css
    WhatsAppButton.jsx
  context/
    LanguageContext.jsx
    useLanguage.js
  data/
    business.js            # Verified contact, address, and map details
    gallery.js             # Centralized gallery items & categories
    services.js            # Service definitions
    translations.js        # English (en) & Tamil (ta) copy
  pages/
    Home.jsx
    About.jsx
    Services.jsx
    Gallery.jsx
    Contact.jsx / Contact.css
  utils/
    usePageMeta.js
  App.jsx
  index.css
  main.jsx
```

## Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

3. **Lint & build for production**

   ```bash
   npm run lint
   npm run build
   ```

## Optional EmailJS Configuration

To enable direct email delivery from the Contact enquiry form, create a `.env` file based on `.env.example`:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

If these environment variables are not configured, the form informs the visitor and provides a pre-filled **Send via WhatsApp** option.

## Deployment

The project includes `vercel.json` for client-side React Router rewrites and is ready for deployment on **Vercel**.
