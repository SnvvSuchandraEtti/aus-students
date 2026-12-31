<p align="center">
  <img src="assets/hero-banner.svg" alt="Multi-Campus Student Directory — Demo Privacy Edition" width="100%" />
</p>

# Multi-Campus Student Directory (Demo Privacy Edition)

**Type:** Web App · React 19 / Vite / TypeScript / Tailwind CSS / shadcn/ui

A searchable, filterable multi-campus directory interface with program, campus, department, batch/year, and lateral-entry filters, keyboard-navigable profile modal (`ArrowLeft` / `ArrowRight` / `Escape`), URL-synced query parameters, and recently viewed tracking.

> [!IMPORTANT]
> **Privacy Update:** Previous versions of this repository constructed live institutional photo URLs pointing at `info.aec.edu.in` and called an external QR API (`api.qrserver.com`). On the `upgrade` branch, **all live institutional photo URLs and external QR calls have been removed**. The app now renders an **offline fictional demo cohort** using locally generated SVG data-URI avatars. Prior history remains tagged `original-before-upgrade` for recovery; if needed, the repository owner can review external link hygiene separately.

## Screenshot

![Multi-Campus Student Directory Privacy Demo](screenshots/gallery-demo-1440.png)

## Features

- Filter by **Program** (B-Tech, Diploma, BBA, Pharma, Forensic), **Campus**, **Department**, **Batch/Year**, and **Lateral Entry** toggle.
- Instant search by demo roll number, URL-synced query parameters (`?search=...&campus=...&dept=...`).
- Profile detail modal with copy-roll-number, copy-link, and keyboard arrow navigation.
- Offline deterministic SVG avatar generator — zero external network requests for student images.
- Responsive grid from mobile (`375px`) to widescreen (`1440px`).

## Tech Stack

- React, TypeScript, Vite (`vite build`)
- Tailwind CSS & shadcn/ui components (`src/components/ui/`)
- Framer Motion & Lucide React icons

## Project Structure

```text
aus-students/
├── src/
│   ├── types/student.ts                 # Fictional cohort generator & offline SVG avatar builder
│   ├── pages/Index.tsx                  # Main gallery, pagination, URL sync & modal keyboard nav
│   └── components/
│       ├── SearchAndFilters.tsx         # Program, campus, department, year & LE filters
│       ├── FindMyClassmatesModal.tsx    # Quick section jump modal
│       ├── StudentCard.tsx              # Card tile displaying demo avatar & roll code
│       ├── StudentModal.tsx             # Detail modal (external QR removed)
│       └── ui/                          # shadcn/ui primitives
└── package.json
```

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Known Notes

- All displayed names, IDs, and avatars are fictional demo records generated locally inside `src/types/student.ts`.
