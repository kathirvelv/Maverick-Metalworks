# Maverick Metalworks

Three-page portfolio & quote request web application for **Maverick Metalworks** (7054 Christian Light Rd, Fuquay-Varina, NC), built with React, Vite, React Router, and Tailwind CSS.

## Pages
- `/` — **Home**: Hero showcase, core capabilities summary, and "Inside the Shop" equipment tour.
- `/custom-fab` — **Custom Fab & Off-Road**: Trail armor showcase, precision CNC plasma specifications (`4ft x 8ft`, `16-ga to 1/2"`, `+/- 0.030"`), and `@MaverickMetalworks` build gallery with lightbox preview.
- `/quote` — **Request a Quote**: Project inquiry form with CAD/sketch drag-and-drop upload validation (`.DXF`, `.DWG`, `.PDF`, `.JPG`, `.PNG` up to 25MB).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Push to GitHub

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploy to Vercel

This project includes `vercel.json` configured for Vite (`dist` output directory) and client-side SPA routing rewrites across `/`, `/custom-fab`, and `/quote`.

- **Option 1 (Vercel Dashboard)**: Import the GitHub repository in Vercel — framework preset **Vite** is detected automatically.
- **Option 2 (Vercel CLI)**:
  ```bash
  npm i -g vercel
  vercel --prod
  ```

> **Pre-launch note**: Update `phoneDisplay`, `phoneHref`, `email`, and social URLs in `src/data/siteContent.js` with your live shop contact info, and wire the form submission handler in `src/pages/QuotePage.jsx` to your preferred backend/form endpoint (e.g., Formspree, Resend, or a Vercel Function).
