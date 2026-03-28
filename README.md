# 🍺 British Pub Sarajevo — React + Vite Website

A fully static, production-ready website for British Pub Sarajevo, built with **React 18 + Vite 5**.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open http://localhost:5173
```

## Build for Production

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

---

## Project Structure

```
src/
├── main.jsx                  # App entry — StrictMode + BrowserRouter
├── App.jsx                   # Route definitions
├── index.css                 # Global CSS variables, reset, shared utilities
│
├── assets/
│   └── images.js             # All pub photos as base64 JPEG exports
│
├── data/
│   └── content.js            # All text content: beers, menu items, hours
│
├── hooks/
│   └── useScrollReveal.js    # IntersectionObserver scroll-reveal hook
│
├── components/
│   ├── Navbar.jsx             # Sticky nav with mobile overlay
│   ├── Navbar.module.css
│   ├── Footer.jsx
│   ├── Footer.module.css
│   ├── UnionJack.jsx          # Reusable CSS-only Union Jack flag
│   ├── UnionJack.module.css
│   ├── UJWatermark.jsx        # Fixed blurred UJ watermark (scroll-triggered)
│   ├── UJWatermark.module.css
│   ├── BeerCard.jsx
│   ├── BeerCard.module.css
│   ├── Map.jsx                # Google Maps + Street View iframes
│   ├── Map.module.css
│   ├── ContactForm.jsx        # Validated contact form
│   └── ContactForm.module.css
│
└── pages/
    ├── Home.jsx + Home.module.css
    ├── About.jsx + About.module.css
    ├── Menu.jsx + Menu.module.css
    ├── Gallery.jsx + Gallery.module.css     ← includes lightbox
    └── Contact.jsx + Contact.module.css
```

---

## Pages

| Route      | Page    | Description                                              |
|------------|---------|----------------------------------------------------------|
| `/`        | Home    | Hero, featured beers, atmosphere, mini gallery, CTA      |
| `/about`   | About   | Story, info cards, culture section, embedded map         |
| `/menu`    | Menu    | Tabbed menu: Draft, Bottled, Whiskey, Snacks             |
| `/gallery` | Gallery | Full photo grid with lightbox navigation                 |
| `/contact` | Contact | Opening hours, contact details, form, full maps embed    |

---

## Key Features

- **Animated Union Jack** in the navbar (CSS perspective animation)
- **Blurred UJ watermark** fixed in background, fades in on scroll
- **Google Maps + Street View** both embedded on About & Contact pages
- **Photo lightbox** on Gallery page with keyboard/click navigation
- **Scroll-reveal animations** via custom `useScrollReveal` hook
- **Contact form** with client-side validation (name, email regex, message)
- **React Router** — fully navigable multi-page SPA
- **CSS Modules** — zero class name collisions, component-scoped styles
- **Responsive** — mobile-first, hamburger menu, adaptive grids

---

## Connecting the Contact Form to Real Email

In `src/components/ContactForm.jsx`, replace the comment in `handleSubmit` with a real endpoint:

```js
// Option A: Formspree (free tier available)
await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(fields),
})

// Option B: Netlify Forms — add data-netlify="true" to the <form> tag
// Option C: EmailJS — free tier for personal projects
```

---

## Deployment

This is a fully static site — deploy the `/dist` folder to any host:

- **Netlify**: `netlify deploy --dir=dist`
- **Vercel**: `vercel --prod`
- **GitHub Pages**: use `vite-plugin-gh-pages`
- **Any static host**: just upload the `/dist` contents

For React Router to work on static hosts, configure redirects:
- Netlify: `public/_redirects` → `/* /index.html 200`
- Vercel: `vercel.json` → `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`

---

## Design System

| Token            | Value           | Usage                        |
|------------------|-----------------|------------------------------|
| `--gold`         | `#c9a84c`       | Accents, prices, headings em |
| `--brown`        | `#2a1400`       | Section backgrounds          |
| `--brown-dark`   | `#0d0700`       | Page base background         |
| `--green`        | `#1a3a2a`       | Alt section backgrounds      |
| `--cream`        | `#f4ead0`       | Primary text                 |
| `--font-display` | Playfair Display| Headings, prices             |
| `--font-body`    | EB Garamond     | Body copy, UI text           |
| `--font-accent`  | Cinzel          | Column headers, numbers      |
