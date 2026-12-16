# NexPix

NexPix is a responsive image and PDF productivity workspace built with React, TypeScript, and Vite. It includes a dashboard, tool areas, processing history, local preferences, theme controls, and responsive navigation.

## Features

- Dashboard with usage-style statistics and popular tool shortcuts
- Separate image and PDF tool areas
- Processing history with search, filters, size summaries, and deletion controls
- Configurable image format, quality, downloads, and history preferences
- Light and dark themes
- Responsive desktop and mobile navigation
- Local browser storage for settings and history
- Reusable UI, layout, upload, preview, download, and progress components

The dashboard presents planned image and PDF actions such as compression, resizing, conversion, merging, and splitting. Individual processing integrations are implemented in stages under `src/features/`.

## Tech Stack

- React 19
- TypeScript 6
- Vite 8
- React Router 7
- Tailwind CSS 4
- Lucide React and React Icons
- ESLint

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the local URL printed by Vite, typically `http://localhost:5173`.

### Production Build

```bash
npm run build
```

Preview the production output locally:

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run the TypeScript project build and create the production bundle |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Serve the production build locally |

## Application Routes

| Route | Page |
| --- | --- |
| `/dashboard` | Main workspace dashboard |
| `/image` | Image tools |
| `/pdf` | PDF tools |
| `/history` | Processing history |
| `/settings` | Local application preferences |
| `/about` | About NexPix |

The root URL redirects to `/dashboard`.

## Project Structure

```text
src/
├── components/
│   ├── common/       # Shared file and UI helpers
│   ├── dashboard/    # Dashboard sections and cards
│   ├── layout/       # App shell, sidebar, topbar, and footer
│   └── ui/           # Reusable interface components
├── config/           # Navigation and tool configuration
├── features/
│   ├── file/         # Shared file feature types and components
│   ├── image/        # Image tool feature modules
│   └── pdf/          # PDF tool feature modules
├── hooks/            # Shared React hooks
├── pages/            # Route-level pages
├── routes/           # Application route definitions
├── services/         # Download, image, and PDF service modules
├── store/            # Local application state
├── styles/           # Theme, global, and animation styles
├── types/            # Shared TypeScript types
└── utils/            # Validation, formatting, and download helpers
```

## Data and Preferences

NexPix stores client-side preferences and history in browser `localStorage` under:

- `nexpix_settings`
- `nexpix_history`

No backend or external account is required for the current interface.

## Development Notes

- The React Compiler is enabled through the Vite plugin configuration.
- Tailwind CSS 4 is integrated through the Vite plugin.
- Theme and layout styles are driven by shared variables in `src/styles/`.
- Run `npm run lint` and `npm run build` before submitting changes.
