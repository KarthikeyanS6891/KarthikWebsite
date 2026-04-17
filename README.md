# Karthikeyan S — Personal Website

Single-page portfolio site with a contact form. React frontend, Node.js/Express backend, Microsoft SQL Server storage.

## Structure

```
KarthikWebsite/
├── client/   # React (Vite) single-page app
└── server/   # Node.js + Express API, mssql driver
```

## Prerequisites

- Node.js 18+
- Microsoft SQL Server (local, Express, or LocalDB) reachable from the backend
- A SQL login with permission to create a table in the target database

## 1. Database setup

Run [server/sql/schema.sql](server/sql/schema.sql) against your database. It creates a `ContactSubmissions` table.

```sql
-- from SSMS or sqlcmd
:r server\sql\schema.sql
```

## 2. Backend

```bash
cd server
npm install
cp .env.example .env       # then edit with your DB credentials
npm run dev
```

Server listens on `http://localhost:4000` by default. Endpoint: `POST /api/contact`.

## 3. Frontend

```bash
cd client
npm install
npm run dev
```

Vite dev server runs on `http://localhost:5173` and proxies `/api` calls to the backend.

## Production build

```bash
cd client && npm run build
```

The `client/dist` folder can be served by any static host, or by the Express server if you add `express.static` (kept separate here to stay minimal).

## Customizing content

Personal content lives in the component files under [client/src/components](client/src/components). Edit [About.jsx](client/src/components/About.jsx) and [Skills.jsx](client/src/components/Skills.jsx) to tailor the copy.
