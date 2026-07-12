# CarRent Backend

Express and MongoDB API for the CarRent frontend.

## Setup

1. Copy `.env.example` to `.env`.
2. Set `MONGO_URI` and `JWT_SECRET`.
3. Run:

```bash
npm install
npm run server
```

The API runs on `http://localhost:5001`.

Default cars are seeded automatically when the database has no cars. You can also run:

```bash
npm run seed
```

Default owner login:

```txt
owner.admin@carrent.com
CarRentOwner@2026
```

## Main Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `GET /api/cars`
- `GET /api/cars/:id`
- `POST /api/cars` owner only
- `GET /api/cars/mine` owner only
- `PATCH /api/cars/:id/availability` owner only
- `DELETE /api/cars/:id` owner only
- `POST /api/bookings`
- `GET /api/bookings/mine`
- `GET /api/bookings/owner` owner only
- `PATCH /api/bookings/:id/status` owner only
- `GET /api/owner/dashboard` owner only

For protected routes, send:

```http
Authorization: Bearer YOUR_TOKEN
```
