# Krikbuzz Live

A mobile-first live cricket match centre with an always-live synthetic demo match, live scorecard, ball-by-ball feed, predictions, leaderboard, fan chat and AI-assisted match Q&A.

## Stack
- React 18 + Vite
- Node.js + Express
- PostgreSQL + Prisma
- Socket.IO and raw WebSockets
- JWT + bcryptjs authentication
- Optional Gemini API integration

## Repository structure
- `client/`: responsive React application
- `server/`: Express API, simulator, WebSocket hub and Prisma schema
- `render.yaml`: Render Blueprint
- `docker-compose.yml`: local PostgreSQL and Redis containers

## Local setup
1. Install Node.js 20+ and Docker Desktop.
2. From the repository root run `docker compose up -d postgres`.
3. Run `cd server`, copy `.env.example` to `.env`, and configure `DATABASE_URL` and a strong `JWT_SECRET`.
4. In `server/`, run `npm install`, `npx prisma generate`, `npx prisma db push`, then `npm run dev`.
5. In a second terminal, run `cd client && npm install && npm run dev`.
6. Open http://localhost:5173. API health: http://localhost:5000/api/health.

## API contract
- `GET /api/health`
- `POST /api/auth/signup` and `POST /api/auth/login`
- `GET /api/matches`
- `GET /api/matches/:id/balls?since=N`
- Raw WebSocket: `/ws?matchId=demo&since=N`
- `POST /api/matches/:id/predictions`
- `GET /api/matches/:id/leaderboard`
- `GET/POST /api/matches/:id/chat`
- `POST /api/matches/:id/ask`
- `POST /api/matches/:id/simulate` (admin only)

## Deployment
The Render Blueprint is in `render.yaml`. Create a PostgreSQL database and set `DATABASE_URL` in Render. Set `GEMINI_API_KEY` to enable Gemini-generated commentary and moderation/Q&A. If omitted, deterministic fallback commentary and data-backed answers are used.

## Demo admin
On first boot, an admin account is created from `ADMIN_EMAIL` and `ADMIN_PASSWORD`. Set both to private strong values in the hosting environment. Never commit real credentials or API keys.

## Known limitations and evaluation notes
- The demo simulator is synthetic, not a live cricket data provider.
- The realtime hub is currently single-instance; Redis pub/sub and a Socket.IO Redis adapter are not implemented.
- Free Render web services can sleep when idle, and free database tiers have storage/activity limits. Do not claim guaranteed continuous availability through January 31 on a free tier.
- Basic local moderation is not a replacement for a production trust-and-safety system.
- Before claiming full evaluation readiness, run integration tests for authentication, replay ordering, prediction locking/scoring and moderation, plus 50-client and sustained-load tests. The included Jest health test is a smoke test only.

## Test
```bash
cd server
npm test
```
