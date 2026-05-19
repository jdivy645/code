# Rajasthan Carbon Mitra — Carbon Emission & Saving Calculator

A MERN stack web application for the **Rajasthan State Pollution Control Board** that lets
citizens of Rajasthan calculate their carbon impact from:

1. **Vehicle fuel use** (petrol / diesel, two- or four-wheeler)
2. **Electricity saving** (monthly units × zero-use hours)

All calculations are saved anonymously (no login, no personal info). A **public dashboard**
shows aggregated insights with KPI cards and charts.

---

## Tech stack

- **Frontend:** React 18 + Vite, React Router, Tailwind CSS, Recharts, Axios, lucide-react
- **Backend:** Node.js, Express, Mongoose, Helmet, CORS, express-rate-limit, compression
- **Database:** MongoDB (local or Atlas)

---

## Project structure

```
code/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── api/             # Axios client + endpoints
│   │   ├── components/      # layout, common, home, calculator, dashboard, about
│   │   ├── pages/           # Home, Calculator, Dashboard, About, NotFound
│   │   ├── utils/           # calculations, constants, formatters
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── .env.example
└── server/                  # Node + Express backend
    ├── src/
    │   ├── config/db.js
    │   ├── controllers/     # calculationController, dashboardController
    │   ├── middleware/      # errorHandler, rateLimiter
    │   ├── models/          # Calculation.js
    │   ├── routes/          # health, calculations, dashboard
    │   ├── utils/calculations.js
    │   ├── app.js
    │   └── server.js
    ├── package.json
    └── .env.example
```

---

## Environment variables

Copy each `.env.example` to `.env` and edit if needed.

### `server/.env`
```
PORT=5000
# Local dev:
MONGODB_URI=mongodb://127.0.0.1:27017/rajasthan-carbon-calculator
# Or a cloud cluster (recommended even for dev):
# MONGODB_URI=mongodb+srv://USER:PASS@CLUSTER.mongodb.net/rajasthan-carbon-calculator?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### `client/.env`
```
VITE_API_BASE_URL=http://localhost:5000/api
```

> **Important:** `server/.env` is gitignored and never deployed. For production deployment, set `MONGODB_URI` directly on the hosting platform (Vercel, Render, etc.) — see the **Deployment** section below.

---

## Setup & run

### 1. Start MongoDB
Use a local MongoDB (`mongod`) or MongoDB Atlas. Update `MONGODB_URI` accordingly.

### 2. Backend
```powershell
cd server
npm install
npm run dev
```
Server runs on **http://localhost:5000**. Health check: `GET /api/health`.

### 3. Frontend
```powershell
cd client
npm install
npm run dev
```
Frontend runs on **http://localhost:5173**.

---

## Formulas

| Module | Formula |
|---|---|
| Two-wheeler (petrol) | `Carbon kg = (km / 35) × 2.31` |
| Four-wheeler (petrol) | `Carbon kg = (km / 13) × 2.31` |
| Four-wheeler (diesel) | `Carbon kg = (km / 15) × 2.68` |
| Electricity carbon saved | `Carbon saved kg = monthlyUnits × zeroHours × 0.001134` |

All values rounded to **2 decimals**.

### Quick formula tests
- `km=35, two-wheeler petrol` → `2.31 kg`
- `km=13, four-wheeler petrol` → `2.31 kg`
- `km=15, four-wheeler diesel` → `2.68 kg`
- `units=1000, hours=10` → `11.34 kg`

---

## REST API

Base: `http://localhost:5000/api`

| Method | Route | Description |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/calculations` | Submit a calculation (vehicle or electricity) |
| GET | `/dashboard/summary` | KPI totals (supports filters) |
| GET | `/dashboard/charts` | Chart data (time series + distributions) |
| GET | `/dashboard/recent?limit=10` | Most recent anonymous submissions |

Dashboard endpoints accept optional query params: `from`, `to`, `district`, `type`.

### Sample POST body — vehicle
```json
{
  "calculatorType": "vehicle",
  "district": "Jaipur",
  "userCategory": "Citizen",
  "vehicle": {
    "kmTravelled": 120,
    "vehicleType": "fourWheeler",
    "fuelType": "petrol"
  }
}
```

### Sample POST body — electricity
```json
{
  "calculatorType": "electricity",
  "district": "Jodhpur",
  "userCategory": "Factory",
  "electricity": { "monthlyUnits": 1000, "zeroHours": 10 }
}
```

---

## Privacy

- **No login system.** No name, phone, email, address, Aadhaar collected.
- Only calculator inputs + optional district / category are stored.
- The dashboard is **fully public**; data is always shown aggregated and anonymous.

---

## Security & limits

- `helmet` for security headers
- `cors` restricted to `CLIENT_URL`
- `express-rate-limit`:
  - **20** submissions / 15 min / IP for `POST /api/calculations`
  - **100** requests / 15 min / IP general
- Request body limit: `32kb`
- All inputs validated and recalculated on the server before saving.

---

## Pages

| Route | Page |
|---|---|
| `/` | Home — hero, how-it-works, module cards |
| `/calculator` | Vehicle / electricity calculator with live preview |
| `/dashboard` | Public KPI cards + charts + recent activity |
| `/about` | Formula guide, privacy info, FAQ |
| `*` | 404 |

---

## Deployment (Vercel)

This repo is configured as a Vercel monorepo: the React client is built to `client/dist`, and the Express API is served as a single serverless function at `api/[...slug].js` (Vercel rewrites every `/api/*` request to it). See `vercel.json` and the root `package.json`.

### 1. Provision MongoDB Atlas

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. **Database Access** → add a user with **Read and write to any database**.
3. **Network Access** → **Add IP Address** → **Allow Access From Anywhere** (`0.0.0.0/0`). Vercel functions use rotating IPs, so an allow-list of specific IPs will not work.
4. **Connect** → **Drivers** → copy the connection string. Replace `<password>` with the URL-encoded password and add a database name before the `?`:
   ```
   mongodb+srv://USER:URL_ENCODED_PASSWORD@cluster.xxx.mongodb.net/rajasthan-carbon-calculator?retryWrites=true&w=majority
   ```

### 2. Set environment variables on Vercel

Vercel dashboard → your project → **Settings** → **Environment Variables**. Add for **Production** (and Preview if you use preview deploys):

| Name | Required | Value |
|---|---|---|
| `MONGODB_URI` | **yes** | the Atlas string from step 1 |
| `NODE_ENV` | recommended | `production` |
| `CLIENT_URL` | optional | only set if the frontend is on a different domain than the API |
| `VITE_API_BASE_URL` | optional | leave unset for same-origin Vercel deploys — the client falls back to `/api` automatically. Set to `https://<your-backend>/api` only if you host the frontend separately |

> Environment variables do **not** apply to existing deployments. After adding or changing them, you must **redeploy**: Vercel → Deployments → latest → ⋯ → **Redeploy**.

### 3. Verify

After redeploy, open these URLs and confirm:

- `https://<your-app>.vercel.app/api/health` → `{"ok":true,"database":"connected","hasMongoUri":true}`
- `https://<your-app>.vercel.app/api/dashboard/summary` → `{"success":true,"data":{...}}`

If `/api/health` returns `"database":"disconnected"` or `"hasMongoUri":false`, the env var is missing or unreachable. Open Vercel → **Logs** to see the underlying MongoDB driver error.

### Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Dashboard shows *"Database is offline"* | `MONGODB_URI` not set in Vercel or Atlas IP allow-list blocks Vercel | Add the env var, allow `0.0.0.0/0` in Atlas, redeploy |
| Dashboard shows *"Backend API is not reachable"* | Wrong `VITE_API_BASE_URL` or API not deployed | Leave `VITE_API_BASE_URL` unset for same-origin Vercel deploys |
| `/api/health` returns `404 DEPLOYMENT_NOT_FOUND` | The domain you're hitting has no active deployment | Use the URL shown in Vercel → Deployments → latest |
| `MongoServerError: bad auth` in logs | Wrong username/password, or unescaped special chars | URL-encode the password (`@`→`%40`, `#`→`%23`, etc.) |

---

## Screenshots

_To be added._
