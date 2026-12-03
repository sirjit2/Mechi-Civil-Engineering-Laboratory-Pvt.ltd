# Mechi Civil Engineering Laboratory Pvt. Ltd.

- `frontend/`: React, Vite and Tailwind CSS
- `backend/`: Node.js and Express

Needs Node.js 22.9 or newer.

## First time
    npm run setup

## Development
    npm run dev

Open the address Vite prints (usually http://localhost:5173). The backend runs on port 4000.

## Production
    npm run build
    npm start

The backend serves the site and the API on http://localhost:4000.

## Database (PostgreSQL, required)
1. Copy `backend/.env.example` to `backend/.env` and set `DATABASE_URL`.
2. Run `npm run db:setup` once.
3. Run `npm run dev`. View quote requests with `npm run db:list`.

Back up the database regularly. `.env` is not committed to Git.

## Email (optional)
To also receive requests by email, fill in the SMTP settings in `backend/.env`.
