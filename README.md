Room Rent - Server

Simple Express + Mongoose API for the Room Rent project.

Setup

1. Copy `.env.example` to `.env` and set `MONGO_URL`, `PORT`, and `JWT_SECRET`.
2. Install dependencies:

```bash
cd server
npm install
```

3. Run dev server:

```bash
npm run dev
```

APIs

- POST /api/auth/register
- POST /api/auth/login
- GET /api/rooms?area=...
- POST /api/rooms (create room)
- POST /api/bookings
- GET /api/bookings/:id

Notes

This is a minimal implementation for local development. For production, secure JWT secret, add validation and rate-limiting, and consider using transactions for booking flow.
