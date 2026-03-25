# 🌊 AquaShop

A water-themed React shopping app built as a beginner React project.

## Features

- 🏠 **Home page** — Welcome page with water facts and features
- 🛍️ **Shop page** — Products fetched from FakeStore API with quantity controls
- 🛒 **Cart page** — Full cart management with quantity updates and removal
- 🔢 **Live cart count** — Badge on the Navbar updates in real time
- 📱 **Responsive** — Works on mobile and desktop

## Tech Stack

- React 18
- React Router v6
- Vite
- CSS (no frameworks — beginner-friendly)
- FakeStore API

---

## Getting Started (Local Development)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the dev server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**  
   Visit `http://localhost:5173`

---

## Deploying to Netlify

1. Push your project to a GitHub repository.
2. Go to [netlify.com](https://netlify.com) and sign in.
3. Click **"Add new site" → "Import an existing project"**.
4. Connect your GitHub account and select the repo.
5. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click **Deploy site**.

> ✅ The `public/_redirects` file is already included for SPA routing.

---

## Deploying to Vercel

1. Push your project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **"Add New Project"** and import your GitHub repo.
4. Vercel will auto-detect Vite. Keep defaults.
5. Click **Deploy**.

> ✅ The `vercel.json` file is already included for SPA routing.

---

## Project Structure

```
aquashop/
├── public/
│   ├── _redirects        ← Netlify SPA routing
│   └── wave.svg          ← Favicon
├── src/
│   ├── components/
│   │   ├── Navbar.jsx    ← Navigation bar with cart badge
│   │   ├── Navbar.css
│   │   ├── ProductCard.jsx ← Shop product card with quantity control
│   │   └── ProductCard.css
│   ├── context/
│   │   └── CartContext.jsx ← Global cart state (Context API)
│   ├── pages/
│   │   ├── Home.jsx      ← Home page
│   │   ├── Home.css
│   │   ├── Shop.jsx      ← Shop page (fetches from FakeStore API)
│   │   ├── Shop.css
│   │   ├── Cart.jsx      ← Cart page
│   │   └── Cart.css
│   ├── App.jsx           ← App root with routing
│   ├── index.css         ← Global styles
│   └── main.jsx          ← Entry point
├── index.html
├── vite.config.js
├── vercel.json           ← Vercel SPA routing
└── package.json
```
