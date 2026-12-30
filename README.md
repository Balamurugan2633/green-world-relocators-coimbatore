# Green World Relocators – Coimbatore landing page

React + Vite single page, same design as the Madurai site.

    npm install
    npm run dev       # development, http://localhost:5173
    npm run build     # production files in dist/

- **Text, phone number, services, areas, FAQs:** `src/content.js`
  (hero, intro and section headings are in `src/components/`)
- **Title and search description:** `index.html`
- **Colours and layout:** `src/styles.css`

The site address is `https://coimbatore.gwrelocator.com/` (in `src/content.js`, `index.html`
and `public/robots.txt`). This is its own repository and its own Vercel project, separate from the Madurai site.
Vercel detects Vite automatically; no settings need changing.

