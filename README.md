# Bagpack

**Pack once. Reuse forever.**

A portfolio-quality reusable packing list application built with Next.js, React, and TypeScript. Create packing lists once, track progress as you pack, and reuse them for every future trip.

## Overview

Bagpack helps travelers stop rebuilding checklists from scratch. Save lists locally, organize items by category, track packing progress, and duplicate completed lists with packed states reset — ready for the next adventure.

## Key Features

- **Polished marketing landing page** with product preview built from real UI components
- **Dashboard** with stats, debounced search, and trip-type filters
- **Packing lists** with category progress, priority badges, and item notes
- **Reuse workflow** — duplicate a list, reset packed states, update trip details
- **Template library** — Weekend, Business, Beach, Hiking, Camping, International
- **LocalStorage persistence** — no backend required for the MVP
- **Local accounts** — username/password sign-up, sign-in, logout, and isolated browser data
- **Light & dark mode** with intentional dark surfaces
- **Responsive layouts** from 375px to desktop
- **Accessibility** — semantic HTML, keyboard navigation, ARIA labels, focus states
- **Empty, loading, and error states** with toast feedback

## Screenshots

<!-- Add screenshots of the landing page, dashboard, and packing list views here -->

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Lucide React](https://lucide.dev/) icons
- CSS custom properties design system (no UI framework)
- [Vitest](https://vitest.dev/) for unit tests

## Architecture

```
app/
  page.tsx                 # Marketing landing page
  layout.tsx               # Root layout + theme bootstrap
  login/page.tsx           # Local account sign-in
  signup/page.tsx          # Local account registration
  dashboard/
    page.tsx               # Overview, stats, recent lists
    templates/page.tsx     # Template library
    lists/
      new/page.tsx         # Create list form
      [id]/page.tsx        # Packing checklist (core experience)

components/
  landing/                 # Landing page sections
  layout/                  # App shell, search
  dashboard/               # Stats, list cards
  packing/                 # Categories, items, modals
  templates/               # Template cards
  ui/                      # Shared UI primitives

lib/
  storage.ts               # localStorage read/write
  auth.ts                  # Local account/session helpers
  seed.ts                  # Test fixture data
  templates.ts             # Trip templates
  list-utils.ts            # Business logic (stats, filter, duplicate)
  utils.ts                 # Helpers (uid, pct, formatDate)

hooks/
  useAppData.ts            # Data loading + persistence
  useAuth.ts               # Local session state
  useTheme.ts              # Theme toggle
  useToast.ts              # Toast notifications
  useDebounce.ts           # Search debounce

types/
  index.ts                 # Shared TypeScript types
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Run Vitest tests |

## Persistence

Authentication is intentionally local and browser-based for this portfolio application. Accounts use a username and a Web Crypto SHA-256 password hash with a per-account salt; there is no email, backend database, or third-party auth provider. This is not a substitute for server-side production authentication.

Each account has isolated packing data stored under `bagpack_data_<username>`, and a lightweight `bagpack_session` keeps the local sign-in active across refreshes. Malformed local storage is handled safely, and legacy `bagpack-data-v1` data is left untouched rather than silently assigning it to a new account.

The storage layer (`lib/storage.ts`) can later be swapped for Supabase, PostgreSQL, or another backend without changing UI components.

## Testing

Tests cover core business logic:

- Progress calculation
- List stats and dashboard aggregates
- Search and trip-type filtering
- List duplication with packed state reset

```bash
npm test
```

## Accessibility

- Semantic landmarks (`main`, `nav`, `header`, `footer`)
- Visible focus rings on interactive elements
- Accessible dialogs with Escape to close and focus management
- Checkbox buttons with `aria-pressed` and descriptive labels
- Progress bars with `role="progressbar"` and `aria-valuenow`
- Respects `prefers-reduced-motion`

## Future Improvements

- Cloud sync
- Collaborative lists
- Drag-and-drop item reordering
- Custom categories and templates
- Export to PDF or shareable link
- Offline PWA support

## License

Private portfolio project.
