# CarRent

Full-stack car rental app with React, Express, MongoDB, authentication, car management, bookings, and owner dashboard.

## Local Setup

```bash
npm run install:all
npm run seed
npm run dev:backend
npm run dev:frontend
```

Frontend: `http://localhost:5174`
Backend: `http://localhost:5001`

Default owner account:

```txt
Email: owner.admin@carrent.com
Password: CarRentOwner@2026
```

## Environment

Create `backend/.env`:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/carrent
JWT_SECRET=change-this-secret
CLIENT_URL=http://localhost:5174
SEED_DEFAULT_DATA=true
```

Customer signup always creates a normal user account. Owner access is only available through the seeded owner account above.

For deployment, set:

```env
NODE_ENV=production
MONGO_URI=your-mongodb-atlas-url
JWT_SECRET=a-long-random-secret
CLIENT_URL=https://your-deployed-domain.com
SEED_DEFAULT_DATA=true
```

## Deployment

Use the root project as the deploy directory.

Build command:

```bash
npm run install:all && npm run build
```

Start command:

```bash
npm start
```

In production, Express serves the React build from `frontend/dist` and exposes API routes under `/api`.

For Render, this project includes `render.yaml`. Add your `MONGO_URI`, deployed `CLIENT_URL`, and `OWNER_PASSWORD` in Render environment variables before deploying.
