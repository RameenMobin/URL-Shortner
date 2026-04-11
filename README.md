# Trimrr — URL Shortener

A full-stack URL shortener with click analytics, QR code generation, and custom short links. Built with React and Supabase.

🔗 **Live Demo:** [trimrr.in](https://url-shortner-one-chi.vercel.app/)

## Features

- **URL Shortening** — generate a short link from any long URL
- **Custom URLs** — define your own custom slug instead of a random one
- **QR Code Generation** — every shortened URL gets a downloadable QR code
- **Click Analytics** — track total clicks per link with location (city, country) and device breakdowns
- **Dashboard** — manage all your links in one place with search/filter
- **Authentication** — email/password sign up and login with profile picture upload
- **Protected Routes** — dashboard and link pages are gated behind auth

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, React Router v7, Tailwind CSS v4 |
| UI Components | shadcn/ui (Radix UI primitives) |
| Backend / DB | Supabase (Postgres + Auth + Storage) |
| Charts | Recharts |
| Form Validation | Yup |
| Build Tool | Vite |

## Getting Started

### Prerequisites

- Node.js 18+
- A [Supabase](https://supabase.com) project

### Supabase Setup

Create the following tables in your Supabase project:

**`urls` table**
| Column | Type |
|---|---|
| id | int8 (primary key) |
| user_id | uuid (references auth.users) |
| title | text |
| original_url | text |
| short_url | text |
| custom_url | text (nullable) |
| qr | text |
| created_at | timestamptz |

**`clicks` table**
| Column | Type |
|---|---|
| id | int8 (primary key) |
| url_id | int8 (references urls.id) |
| city | text |
| country | text |
| device | text |
| created_at | timestamptz |

Create two **Storage buckets**:
- `qrs` — stores generated QR code images (public)
- `profile_pic` — stores user profile pictures (public)

### Installation

```bash
git clone https://github.com/RameenMobin/url-shortner.git
cd url-shortner
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and fill in your Supabase credentials:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY=your_supabase_publishable_key
```

You can find these in your Supabase project under **Settings → API**.

### Running Locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## Project Structure

```
src/
├── components/
│   ├── molecules/       # Composite components (header dropdown, auth tabs, etc.)
│   └── ui/              # Base UI components (login, signup, cards, stats, etc.)
├── context.jsx          # Global auth state via React Context API
├── db/
│   ├── supabase.js      # Supabase client
│   ├── apiAuth.js       # Auth functions (login, signup, logout, getCurrentUser)
│   ├── apiUrls.js       # URL CRUD operations
│   └── apiClicks.js     # Click tracking and analytics
├── hooks/
│   └── use-fetch.jsx    # Custom hook for async API calls with loading/error state
├── layouts/
│   └── app-layout.jsx   # Shared layout with header and footer
└── pages/
    ├── landing.jsx      # Home page with URL input
    ├── auth.jsx         # Login / Signup page
    ├── dashboard.jsx    # User's links overview
    ├── link.jsx         # Individual link stats page
    └── redirect-link.jsx # Handles short URL redirection + click recording
```

## How It Works

1. A user pastes a long URL on the landing page and clicks **Shorten**
2. If not logged in, they are redirected to the auth page first
3. After login, they can create a short URL with an optional custom slug
4. Every short URL gets a QR code stored in Supabase Storage
5. When someone visits `trimrr.in/<short_url>`, the app looks up the original URL, records the click (device + location via [ipapi.co](https://ipapi.co)), and redirects
6. The link owner can view per-link stats broken down by location and device type

## Deploying to Vercel

1. Push your repo to GitHub
2. Import the project on [Vercel](https://vercel.com)
3. Add your environment variables in **Project Settings → Environment Variables**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY`
4. Deploy — Vercel auto-detects Vite and sets the build config correctly

> Make sure your Supabase project's **Site URL** and **Redirect URLs** (under Auth → URL Configuration) include your Vercel deployment URL.

## License

MIT
