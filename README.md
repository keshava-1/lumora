# Lumora — Staffing & Recruitment

Interactive React + JavaScript web application for **Lumora Staffing & Recruitment** (Hazlet, NJ), built with Vite, React 18, and Three.js (`0.160.0`).

## Tech Stack

- **Framework:** React 18 (JavaScript / JSX)
- **Bundler:** Vite 6
- **3D Studio Stage:** Three.js (`0.160.0`)
- **Styling:** Custom CSS (`src/styles/global.css`) with Dark / Daylight theme support and `prefers-reduced-motion` handling

## Folder Structure

```text
Lumora/
├── assets/                          # Static images, client logos, and industry sprite layers
│   ├── clients/                     # Client partner logos
│   └── sprites/                     # Per-industry layered sprite assets & manifest.json
├── index.html                       # Vite entry HTML (fonts, metadata, #root mount)
├── package.json                     # Dependencies and npm scripts
├── vite.config.js                   # Vite configuration & /assets static middleware/copy
├── README.md                        # Project documentation
└── src/
    ├── main.jsx                     # React entry point
    ├── App.jsx                      # Root shell, page switching, theme, toasts, and modals
    ├── styles/
    │   └── global.css               # Complete design system, themes, and motion keyframes
    ├── data/
    │   ├── industries.js            # 9 specialized industries, 7-chapter data, and extended copy
    │   ├── clients.js               # Client marquee logos & 3D bookshelf stack data
    │   ├── careers.js               # Open job listings, sector filters, and practice artwork map
    │   └── monitors.js              # 3D Lumora Studio monitor configurations
    ├── hooks/
    │   ├── useTheme.js              # Dark / Daylight theme state & circular wipe transition
    │   └── useGlobalMotion.js       # Material ripple, odometer counters, eyebrow decode, scroll fade
    ├── components/
    │   ├── Navbar.jsx               # 3D floating glass pill navigation bar
    │   ├── CanvasStage.jsx          # Interactive Three.js 3D studio stage & orbit monitors
    │   ├── Footer.jsx               # Sunset-drive canvas, enquiry form, directory, LUMORA.26 SVG
    │   ├── IndustryOverlay.jsx      # 7-chapter scroll-driven industry detail overlay & HUD
    │   ├── Opener.jsx               # Industries opening curtain animation
    │   ├── ToastStack.jsx           # Notification toast stack
    │   └── modals/
    │       ├── CareerApplyModal.jsx     # Two-column job application modal with drag/drop resume
    │       ├── HiringEnquiryModal.jsx   # Employer hiring enquiry modal
    │       └── InternalApplyModal.jsx   # Internal Lumora recruitment role application modal
    └── pages/
        ├── HomePage.jsx             # Home view (hero, stats, pillars, services, practices, voices)
        ├── IndustriesPage.jsx       # Industries showcase, sprite rig, direct request, 9-card grid
        ├── ServicesPage.jsx         # Engagement models, audience toggle, 3D tilt cards, CTAs
        ├── ClientsPage.jsx          # Client hero, logo marquee, 3D interactive card stack, impact
        └── CareersPage.jsx          # Searchable & filterable job board with detail panel
```

## Getting Started

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run build
npm run preview
```

Production output is generated in `dist/` with `assets/` automatically copied into `dist/assets/`.
