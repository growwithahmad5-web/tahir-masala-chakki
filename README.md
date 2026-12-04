# Tahir Masala website

React + Vite + React Router + CSS + Lucide React. 7 pages, 69 products, localStorage cart, WhatsApp ordering. No prices anywhere.

## Run
```
npm install
npm run dev      # development
npm run build    # production build in /dist
```

## Add your assets
| What | Where |
|---|---|
| Official logo (PNG, transparent) | `public/logo.png` |
| Product images | `public/products/1.jpg` … `69.jpg` (number = product `id` in `src/data/products.js`) |

Until a file is added, the logo shows the brand name as plain text and each product shows a tile with its Urdu name. The logo is displayed with `object-fit: contain` and is never recolored or cropped.

## Edit content
- `src/config.js` — WhatsApp number, phone, **email (empty, add yours)**, branches, social links.
- `src/content.js` — Our Story and About Us text. Anything in `[brackets]` shows as a placeholder.
- `src/data/products.js` — the 69 products (Urdu, Roman Urdu, English). Fill `description` per product when you have real text. Categories: 1–44 Spices, 45–69 Packet Masala (from your two-column list).

## Deploy
Push to GitHub, import the repo in Vercel (framework: Vite). `vercel.json` already routes all URLs to the app so page refreshes work.
