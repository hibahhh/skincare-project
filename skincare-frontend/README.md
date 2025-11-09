# Skincare Frontend (Blossom Skin)
A small static frontend that fetches product data from the backend.

## How it works
- Static HTML/CSS/JS in `public/`
- `app.js` fetches `/api/products` from the backend.
- Theme: Pink, modern card layout, images pulled from Unsplash.

## Run locally
1. Start backend (see backend README) on port 5000.
2. Serve the frontend `public/` folder. For quick test:
   - `npx http-server public -p 3000`  (or `python -m http.server 3000` from inside public/)
3. Open `http://localhost:3000` in browser.

Note: For development you can host both on the same machine; the frontend assumes backend is at http://localhost:5000
