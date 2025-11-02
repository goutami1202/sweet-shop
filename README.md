# Sweet Shop Management System (TDD Kata)

Full‑stack app: **Node.js (Express + TypeScript + Prisma + PostgreSQL)** + **React (Vite + TypeScript + Tailwind)**.

## Quickstart (Mac)

```bash
docker compose up -d

cd backend
npm install
cp .env.example .env
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```

Open API: http://localhost:3000 ; App: http://localhost:5173

---

## API Endpoints

Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

Sweets (Protected)
- `GET /api/sweets` (list)
- `GET /api/sweets/search` (search by `name`, `category`, `minPrice`, `maxPrice`)
- `POST /api/sweets` (admin)
- `PUT /api/sweets/:id` (admin)
- `DELETE /api/sweets/:id` (admin)

Inventory (Protected)
- `POST /api/sweets/:id/purchase` (decrement stock)
- `POST /api/sweets/:id/restock` (admin; increment stock)

---

## My AI Usage

- I used ChatGPT to scaffold the project, generate boilerplate for controllers, routes, tests, and the React pages.
- I manually reviewed and adjusted code (validation, types, UI labels).
- I followed the co-author policy by adding `Co-authored-by` lines to commits that involved AI assistance.

---

## Mapping to Problem Statement (Checklist)

- [x] Backend API (Node/TS + Express + Prisma + PostgreSQL)
- [x] JWT Auth: register/login
- [x] Protected sweets & inventory endpoints
- [x] **Search endpoint present:** `GET /api/sweets/search` (name/category/price range)
- [x] Admin-only: create/update/delete/restock
- [x] Frontend SPA (React + Vite + TS + Tailwind)
- [x] Registration, Login, Dashboard, Search/Filter, Purchase (disabled when stock 0)
- [x] **Admin UI** for create/update/delete
- [x] TDD ready: Jest + Supertest with starter tests
- [x] README includes **My AI Usage** section + Git co-author instructions