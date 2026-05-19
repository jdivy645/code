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
MONGODB_URI=mongodb://127.0.0.1:27017/rajasthan-carbon-calculator
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### `client/.env`
```
VITE_API_BASE_URL=http://localhost:5000/api
```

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

## Screenshots

_To be added._
