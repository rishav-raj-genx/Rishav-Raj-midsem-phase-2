# Bike Rental Portal

Client-side React and Vite web application for browsing rental two-wheelers (scooters, motorcycles, and electric vehicles), filtering by category, viewing vehicle specifications, and managing active rentals.

**Live Demo:** https://rishav-raj-genx.github.io/Rishav-Raj-midsem-phase-2/ (GitHub Pages CI/CD)

*Note: An earlier Vercel deployment exists at https://bike-rental-sigma.vercel.app/, though it is not linked to repository auto-deploy; the GitHub Pages link reflects the latest fixes and SPA routing.*

## Implemented Features

- **Fleet Overview (`/`):** Displays live summary counts for total fleet size, currently available vehicles, and active rentals.
- **Catalog & Type Filtering (`/bikes`):** Lists 10 local vehicles across `Scooter`, `Bike`, and `Electric` categories with pricing (`₹/hr`), location, engine/EV specs, availability status (`Available`, `Rented`, `Under Maintenance`), and one-click `Rent` / `Return` controls.
- **Vehicle Details (`/bikes/:id`):** Dedicated view showing full vehicle specifications and rental status toggle with back navigation to the catalog.
- **Rented Vehicles Summary (`/rented`):** Tracks currently rented vehicles, calculates combined hourly rental cost, and lets users return vehicles individually.
- **SPA Routing (`*` & `vercel.json`):** Configured with Vercel rewrites for direct route reloads and a client-side 404 fallback page.

## Technology Stack

- **Frontend:** React 19, React Router 8, CSS3
- **Build & Lint:** Vite 8, Oxlint
- **Hosting:** Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm

### Local Development

```bash
git clone https://github.com/rishav-raj-genx/Rishav-Raj-midsem-phase-2.git
cd Rishav-Raj-midsem-phase-2
pnpm install
pnpm dev
```

### Lint, Build & Preview

```bash
pnpm lint
pnpm build
pnpm preview
```

## Project Structure

```text
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── data/
    │   └── bikes.js
    ├── components/
    │   ├── Navbar.jsx
    │   └── Cards.jsx
    └── pages/
        ├── Home.jsx
        ├── Bikes.jsx
        ├── Details.jsx
        └── Rented.jsx
```

## Notes & Limitations

- Vehicle inventory and rental states live in client-side React state (`src/data/bikes.js`) and reset on full browser reload; no backend database or payment integration is used.
- No automated test suite is included; verified via `oxlint`, production `vite build`, and live browser testing.
