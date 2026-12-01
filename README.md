# Eri Tour & Travel: Website, Booking System and Admin Panel

A full-stack web application for a tour and travel agency selling East African safaris (gorilla trekking, wildlife and cultural tours). Customers browse tour packages and send booking requests and questions. The agency's team manages packages, bookings, enquiries and staff accounts in a secure admin panel.

**Stack:** React 18 + TypeScript + Vite + Tailwind CSS + shadcn/ui · Node.js + Express 5 · MongoDB + Mongoose · JWT authentication · Jest + Supertest

| Booking flow (with live price estimate) | Admin dashboard |
|---|---|
| ![Booking](docs/screenshots/booking-review.png) | ![Dashboard](docs/screenshots/admin-dashboard.png) |
| **Managing bookings** | **Customer enquiries** |
| ![Bookings](docs/screenshots/admin-bookings.png) | ![Inquiries](docs/screenshots/admin-inquiries.png) |

## Features

**Public website**
- 13 pages: home, tour packages (search and filters by category, price and duration), package details with day-by-day itinerary, destinations, visa info, blog, gallery, testimonials, about and contact
- **3-step booking form** with validation, package pre-selection from the package page, and a live price estimate. The request is saved and the customer gets a reference number.
- **Contact form** that saves enquiries for the team

**Admin panel** (`/admin`)
- **Dashboard** with real numbers: bookings by status, confirmed revenue, open enquiries, bookings per month chart, most-booked tours
- **Bookings:** search and filter, confirm or cancel, record payments (unpaid, deposit, paid), edit details, notes
- **Tour packages:** create, edit, activate or deactivate (inactive tours disappear from the website), itinerary editor
- **Enquiries:** open or closed status, priority, reply (saved on the enquiry and opened in your email app)
- **Users:** admins create staff accounts. Two roles: *staff* (bookings, packages, enquiries) and *admin* (everything, including users and deleting records).

**Security**
- Passwords hashed with **bcrypt**; login with **JWT** tokens that expire; no public sign-up for the back office
- Every admin endpoint is protected on the server, and role checks are enforced on the server too, not just hidden in the UI
- Server-side validation and whitelisting. A customer can't set their own price or confirm their own booking, because prices are calculated from the package on the server.
- Login rate limiting, Helmet security headers, restricted CORS, generic login errors (no account enumeration), search input escaped
- Secrets in `.env` (never committed). The first admin account is created from environment variables.

## Getting started

Requirements: **Node.js 18+** and **MongoDB** (local install or a free MongoDB Atlas cluster).

```bash
git clone https://github.com/Kalil20000task/Eri-Tour-and-Travel-Agency1.3.git
cd Eri-Tour-and-Travel-Agency1.3

# 1. API
cd backend
npm install
cp .env.example .env        # set MONGODB_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm run dev                 # http://localhost:5000 - first start creates the admin + 8 tour packages

# 2. Website (second terminal, project root)
npm install
npm run dev                 # http://localhost:3000  (calls to /api are forwarded to the backend)
```

Sign in at **http://localhost:3000/login** with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you set.

| Command | What it does |
|---|---|
| `npm run dev` | website (Vite dev server, port 3000) |
| `npm run api` | API in watch mode (same as `cd backend && npm run dev`) |
| `npm test` | API test suite |
| `npm run build` | production build of the website into `build/` |
| `cd backend && npm run seed -- --reset-packages` | reload the tour packages from `backend/data/packages.json` |

**Production:** set `NODE_ENV=production`, a long random `JWT_SECRET` and `CLIENT_ORIGIN=https://your-site`. Build the website with `VITE_API_URL=https://your-api/api npm run build` and serve `build/` from any static host.

## API

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/login` · GET `/api/auth/me` · PUT `/api/auth/password` | public / signed in |
| GET | `/api/packages`, `/api/packages/:idOrSlug` | public (active only), staff see all |
| POST, PUT | `/api/packages[/:id]` | staff |
| DELETE | `/api/packages/:id` | admin |
| POST | `/api/bookings` | public (booking form) |
| GET, PUT | `/api/bookings[/:id]` | staff |
| DELETE | `/api/bookings/:id` | admin |
| POST | `/api/inquiries` | public (contact form) |
| GET, PUT | `/api/inquiries[/:id]` | staff |
| GET, POST, PUT, DELETE | `/api/users[/:id]` | admin |
| GET | `/api/stats` | staff (dashboard) |

## Tests

```bash
cd backend && npm test
```

41 automated API tests cover login and token checks, role permissions on every protected route, booking validation (dates, email, phone, travellers), server-side pricing, package visibility, enquiries, user management rules, and dashboard statistics. They run against an in-memory database (`backend/tests/`), so no MongoDB is needed.

`node backend/tests/demo-server.js` starts the real API on that in-memory database. It's handy for a quick demo without MongoDB (admin: `admin@example.com` / `Admin-pass-123`; data resets when it stops).

## Project structure

```
src/
  lib/api.ts                 HTTP client (token handling, errors)
  components/AuthContext.tsx login state, session restore
  components/pages/          public website pages
  components/admin/          admin panel pages
  components/ui/             shadcn/ui components
backend/
  app.js / server.js         Express app / startup (DB connect, first-run seed)
  models/                    User, Booking, Package, Inquiry (Mongoose)
  controllers/ routes/       REST API
  middleware/                JWT auth + roles, error handling
  data/packages.json         seed tour packages
  tests/                     Jest + Supertest
```

## Roadmap

- Blog, destinations and settings admin pages are UI previews; their content is still static
- Email notifications (booking confirmation, enquiry replies) via SMTP
- Online deposit payments

UI design based on a Figma layout. Photos from Unsplash (see `src/Attributions.md`).
