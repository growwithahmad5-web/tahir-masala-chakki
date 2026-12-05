# Tahir Masala website

React + Vite + React Router + CSS + Lucide React. 7 pages, 69 products, localStorage cart, WhatsApp ordering. No prices anywhere.

## Run
```
npm install
npm run dev      # development
npm run build    # production build in /dist
```

## Assets
- `public/logo.png` is the official logo (original file, unmodified).
- `public/products/1.jpg` … `69.jpg` are illustrated product visuals, **not photographs** (number = product `id`). Replace any of them with a real photo using the same filename.

## Edit content
- `src/config.js` — WhatsApp number, phone, **email (empty, add yours)**, branches, social links.
- `src/content.js` — Our Story and About Us text. Anything in `[brackets]` shows as a placeholder.
- `src/data/products.js` — the 69 products (Urdu, Roman Urdu, English). Descriptions are based only on the product names; edit as needed. Categories: 1–44 Spices, 45–69 Packet Masala (from your two-column list).

## Deploy
Push to GitHub, import the repo in Vercel (framework: Vite). `vercel.json` already routes all URLs to the app so page refreshes work.
