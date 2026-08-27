# Meridian Estates — Rental Booking Frontend

Full React frontend for a property-rental site, wired up to your existing
Express/MongoDB backend (`https://full-backend-kapadya.vercel.app/api`).

## What's included

- **Home, Listings (search + filter), Property detail** — sample rental
  properties (edit `src/data/properties.js` to plug in real data or a real API).
- **Auth** — Signup, Login, Forgot Password, all calling the real backend
  (`/api/auth/...`). JWT is stored in `localStorage` and attached to every
  request automatically.
- **Cart** — client-side, persisted in `localStorage`.
- **Checkout** — collects renter details + a payment-screenshot upload and
  submits a real order to `POST /api/orders` (multipart/form-data), exactly
  matching your `orderRoutes.js` (`name, phone, country, city, items,
  subtotalPKR, receipt`). Delivery fee logic (Rs 4,000 Pakistan / Rs 11,000
  international) is mirrored client-side just for display — the backend
  recalculates it, which is the right call security-wise.
- **My Rentals** — `GET /api/orders/mine`, with cancel (`PATCH
  /api/orders/:id/cancel`, within your 2-day window).
- **Admin Dashboard** — `GET /api/orders` (all bookings), status update
  (`PATCH /api/orders/:id/status`). Only visible/reachable if the logged-in
  user has `isAdmin: true` in the database.
- Fully responsive (mobile → desktop), animated with Framer Motion
  (page transitions, scroll reveals, hover states, an animated blueprint
  house as the signature visual).

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build → dist/
```

## Libraries used (already in package.json — just run `npm install`)

| Library | Why |
|---|---|
| `react-router-dom` | Routing between pages |
| `axios` | HTTP calls to your backend |
| `react-hot-toast` | Toast notifications (success/error) |
| `framer-motion` | Page/scroll/hover animations |
| `lucide-react` | Icon set |
| `tailwindcss` | Styling |

## Backend notes / things worth fixing

- **`POST /api/auth/forgot-password`** currently resets a password from just
  an email, with no OTP or reset-link verification. Anyone who knows a
  user's email can change their password. Worth adding an email-verification
  step (OTP or signed reset link) before this goes to real users. The
  frontend's Forgot Password page shows a visible warning about this so
  users aren't caught off guard in the meantime.
- **Admin access**: there's no signup flow for admins — you'll need to
  manually set `isAdmin: true` on a user document in MongoDB to test the
  admin dashboard.
- **Google login**: the backend route (`/api/auth/google`) exists, but per
  your request this frontend does **not** include a Google sign-in button.
  If you want it later, it needs `@react-oauth/google` on the frontend and
  a `GOOGLE_CLIENT_ID` env var.

## Project structure

```
src/
  api/axios.js            — axios instance + auth header interceptor
  context/AuthContext.jsx — signup/login/logout/me, JWT persistence
  context/CartContext.jsx — cart state, persisted in localStorage
  components/             — Navbar, Footer, PropertyCard, StatusBadge, etc.
  pages/                  — Home, Listings, PropertyDetail, Cart, Checkout,
                             Login, Signup, ForgotPassword, MyRentals,
                             AdminDashboard, NotFound
  data/properties.js      — sample rental listings
```
