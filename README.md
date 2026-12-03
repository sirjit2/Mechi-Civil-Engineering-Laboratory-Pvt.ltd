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

## Quote requests
Requests are saved to `backend/data/quotes.jsonl`. To also receive them by email,
copy `backend/.env.example` to `backend/.env` and fill in the SMTP settings.

The data file and `.env` are not committed to Git. On hosting, keep `backend/data`
on persistent storage and back it up.
