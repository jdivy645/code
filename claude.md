# Detailed Development Prompt: Rajasthan Carbon Emission Calculator Web Application

## Ready-to-use prompt for building the project

You are an expert MERN stack full-stack developer, UI/UX designer, and product architect. Build a complete multi-page web application for a carbon emission / carbon saving calculator project for the **Rajasthan State Pollution Control Board**. The application should help people of Rajasthan calculate their carbon impact based on simple data entered by them.

The application must be clean, minimal, attractive, nature-inspired, and suitable for a government/environment-focused initiative. It should not include any login system. User calculation data should be saved in the database, and the dashboard should be publicly visible to everyone with aggregated analytics.

---

## 1. Project name and purpose

### Working project name
Use one of these names as the main app name. Prefer the first option unless a better title fits the final UI:

**Rajasthan Carbon Mitra**  
Subtitle: **Carbon Emission & Saving Calculator**

Alternative names:
- Harit Rajasthan Carbon Calculator
- Green Rajasthan Carbon Tracker
- RSPCB Carbon Impact Calculator

### Purpose
Create a web application where citizens of Rajasthan can calculate carbon values in kilograms using two modules:

1. **Vehicle fuel-based carbon calculation** for petrol and diesel usage.
2. **Electricity-based carbon saving calculation** based on monthly electricity units and zero-use hours.

The system should save all submitted calculation records into a MongoDB database. A public dashboard should display overall insights such as total calculations, total carbon value, category-wise stats, chart summaries, and recent anonymous entries.

### Target users
The target users are people of Rajasthan, including:
- General citizens
- Students
- Families
- Office workers
- Factory or business users who want to estimate electricity-related savings
- Awareness campaign participants
- Environmental volunteers

The app should be simple enough for non-technical users.

---

## 2. Important rule: no login system

Do **not** create login, signup, authentication, password, profile, or admin panel features.

The app should work like this:

1. A user visits the website.
2. The user selects the calculator type.
3. The user enters required data.
4. The app calculates the result in kilograms.
5. The result is displayed to the user.
6. The calculation record is saved in MongoDB.
7. The public dashboard updates using aggregated database data.

The dashboard should be visible to everyone. It should not expose private user information. Do not ask for name, phone number, email, Aadhaar, address, or any sensitive personal information.

Recommended optional non-sensitive fields:
- District in Rajasthan
- User type/category, such as Citizen, Student, Business, Factory, Office, Other
- Calculator type: Vehicle or Electricity

---

## 3. Tech stack

Use the MERN stack:

### Frontend
- React.js with Vite
- React Router DOM for multi-page routing
- Tailwind CSS for styling
- Recharts or Chart.js for dashboard charts
- Axios for API calls
- React Hook Form or controlled forms for validation
- Optional: Framer Motion for subtle animations
- Optional: Lucide React icons for simple dashboard and nature icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- CORS
- dotenv
- Helmet for basic security headers
- express-rate-limit for public form submission protection

### Database
- MongoDB Atlas or local MongoDB
- Store every calculation submission
- Use MongoDB aggregation for dashboard summaries

### Required API type
Use a custom REST API built in Express.js. No third-party external API is required for the current calculation because the user manually enters kilometers and electricity data.

Optional external APIs only if explicitly needed later:
- Mapbox or Google Maps Distance Matrix API for automatic travel distance calculation. This is optional and should not be required because the current requirement says the user enters kilometers manually.

---

## 4. Main app pages

This must be a multi-page website.

### Page 1: Home / Landing page
The landing page should only contain:
- Hero section
- Short project introduction
- Website guide / how it works section
- Short content related to the calculator task only
- CTA buttons linking to Calculator and Dashboard pages

Do not place the main calculator form on the landing page. All calculation work should be done on the Calculator page.

### Page 2: Calculator page
This page should contain the actual calculation forms.

It should include two calculator tabs/cards:
1. Vehicle / Fuel Calculator
2. Electricity Saving Calculator

The user should be able to switch between both calculators easily.

### Page 3: Public Dashboard page
This page should show all aggregated analytics publicly. It should have a modern dashboard UI similar to a clean analytics dashboard with KPI cards, charts, filters, and recent anonymous activity.

No login should be needed to view this dashboard.

### Page 4: About / Formula Guide page
This page should explain:
- Purpose of the application
- What data is collected
- Calculation formulas
- Why the tool is useful
- FAQ section

### Optional Page 5: Contact / Awareness page
Only include this if needed. Keep it simple and related to environmental awareness. Do not add login or admin functionality.

---

## 5. UI / UX direction

The design should be inspired by the shared references:

1. A nature-themed landing page with green tones, large clean typography, forest imagery, rounded image cards, and calm spacing.
2. A modern analytics dashboard with a clean overview layout, KPI cards, charts, filters, and soft rounded panels.

Do not copy the exact design, logo, brand name, or copyrighted layout. Use it only as visual inspiration.

### UI theme
Use a minimal, clean, nature-inspired theme.

Required colors from the project brief:
- Dark/nature shade: `#C3CC9B`
- Light shade: `#E4DFB5`

Recommended extended palette:
- Primary deep green: `#06402B`
- Dark forest background: `#071C14`
- Soft sage: `#C3CC9B`
- Sand/light background: `#E4DFB5`
- Off-white card: `#FFFDF1`
- Muted green border: `#A7B77A`
- Success green: `#2F7D32`
- Warning amber: `#D9A441`
- Text dark: `#10251A`
- Text muted: `#5E6B60`

### Typography
Use clean modern fonts:
- Primary: Inter, Manrope, or Poppins
- Headings should be bold, rounded, and modern
- Body text should be readable and professional

### Visual style
- Minimal and attractive
- Rounded cards
- Soft shadows
- Subtle glass / frosted panels if used carefully
- Nature-inspired gradients
- Large readable hero heading
- Clean iconography
- Balanced spacing
- Modern dashboard layout
- Government/environment friendly but not boring

### Suggested visual components
- Leaf icons
- Carbon / CO2 icons
- Electricity icons
- Vehicle icons
- Tree / plant graphics
- Forest or green abstract background shapes
- Soft chart colors matching the theme

### Responsive behavior
The app must be fully responsive.

Desktop:
- Wide hero layout
- Dashboard with cards in rows and charts in two-column sections

Tablet:
- Cards wrap into two columns
- Charts remain readable

Mobile:
- Single column layout
- Forms full width
- Dashboard cards stacked
- Navbar collapses into mobile menu

---

## 6. Landing page requirements

The landing page should be focused and not overloaded.

### Hero section
Create a hero section with:

Headline examples:
- **Calculate Your Carbon Impact for a Greener Rajasthan**
- **Small Actions. Cleaner Air. Greener Rajasthan.**
- **Know Your Carbon Footprint in Kilograms**

Subheadline example:
> A simple public tool for Rajasthan citizens to calculate carbon impact from vehicle fuel use and electricity saving actions. Enter your data, view your result, and contribute anonymous insights to a public environmental dashboard.

Hero CTAs:
- Primary button: **Start Calculating**
- Secondary button: **View Public Dashboard**

Hero visual:
- Use a nature-themed illustration or image card layout inspired by forest/plantation visuals.
- Use green panels and organic shapes.
- Keep it clean and professional.

### Website guide section
Create a guide with 4 steps:

1. **Choose Calculator**  
   Select vehicle fuel or electricity saving calculator.

2. **Enter Simple Data**  
   Add kilometers travelled, vehicle type, fuel type, monthly units, or zero-use hours.

3. **Get Result in kg**  
   The app calculates the carbon value using the given formulas.

4. **Support Public Awareness**  
   Your anonymous result helps build public dashboard insights for environmental awareness.

### Task-related content section
Add a small section explaining the two modules:

- **Vehicle Fuel Calculator**: Estimates carbon value based on travel distance, vehicle type, and fuel type.
- **Electricity Saving Calculator**: Estimates carbon saved based on electricity units and zero-use hours.

Keep this section short. Do not include long unrelated environmental articles.

---

## 7. Calculator page requirements

The Calculator page is the main functional page.

### Page layout
Use a clean two-column layout on desktop:

Left side:
- Calculator input form
- Formula hint
- Validation messages

Right side:
- Result card
- Small explanation
- Recent anonymous impact summary or static tips

On mobile, stack everything vertically.

### Calculator mode selector
Use tabs, segmented buttons, or two cards:
- Vehicle Calculator
- Electricity Calculator

The selected mode should be visually highlighted.

---

## 8. Vehicle / fuel calculator logic

### Inputs
The user should enter:

1. **Kilometers travelled**  
   Variable name: `c1` or `kmTravelled`  
   Type: number  
   Unit: km  
   Required: yes

2. **Vehicle type**  
   Variable options:
   - `twoWheeler`
   - `fourWheeler`

3. **Fuel type**  
   Options:
   - `petrol`
   - `diesel`

### Important fuel selection rule
If vehicle type is **two-wheeler**, fuel type should be automatically selected as **petrol**.

For two-wheeler:
- Auto-select petrol
- Disable or hide the fuel type dropdown
- Show a small note: “Two-wheeler fuel is considered petrol for this calculator.”

For four-wheeler:
- Ask the user to select fuel type
- Fuel options: Petrol or Diesel

### Variables from project brief
- `c1` = kilometers travelled
- `c2.1` = two-wheeler
- `c2.2` = four-wheeler
- `c3.1` = petrol
- `c3.2` = diesel

### Formulas
Use these formulas exactly.

#### Two-wheeler petrol formula
```js
carbonKg = (c1 / 35) * 2.31
```

Meaning:
```js
carbonKg = (kmTravelled / 35) * 2.31
```

#### Four-wheeler petrol formula
```js
carbonKg = (c1 / 13) * 2.31
```

Meaning:
```js
carbonKg = (kmTravelled / 13) * 2.31
```

#### Four-wheeler diesel formula
```js
carbonKg = (c1 / 15) * 2.68
```

Meaning:
```js
carbonKg = (kmTravelled / 15) * 2.68
```

### Vehicle result output
Show the result in kilograms.

Example result text:
> Estimated carbon value: **12.45 kg**

Use the label consistently. For the vehicle module, this value represents carbon emission based on the provided travel and fuel formula. If the final project owner wants all result cards to say “carbon saved,” label it as “Carbon value calculated” or “Carbon impact” to avoid confusion.

### Vehicle validation
- Kilometers must be greater than 0.
- Vehicle type is required.
- Fuel type is required only for four-wheeler.
- Do not allow negative values.
- Round result to 2 decimal places.
- Show clear error messages.

### Vehicle result card should show
- Carbon value in kg
- Kilometers travelled
- Selected vehicle type
- Selected fuel type
- Formula used
- Button: Save Result / Submit Calculation
- After submission: success message that the record is saved anonymously

---

## 9. Electricity saving calculator logic

### Inputs
The user should enter:

1. **Monthly electricity units**  
   Variable name: `c1` or `monthlyUnits`  
   Type: number  
   Unit: electricity units / kWh  
   Required: yes

2. **Zero-use hours**  
   Variable name: `c2` or `zeroHours`  
   Meaning: Number of hours electricity was not used / saved / avoided  
   Type: number  
   Unit: hours  
   Required: yes

### Formula
Use this formula exactly:

```js
carbonSavedKg = c1 * c2 * 0.001134
```

Meaning:

```js
carbonSavedKg = monthlyUnits * zeroHours * 0.001134
```

### Electricity result output
Show output in kilograms.

Example result text:
> Estimated carbon saved: **11.34 kg**

### Electricity validation
- Monthly units must be 0 or greater.
- Zero-use hours must be 0 or greater.
- Do not allow negative values.
- Round result to 2 decimal places.
- Show formula used.

### Electricity result card should show
- Carbon saved in kg
- Monthly units entered
- Zero-use hours entered
- Formula used
- Button: Save Result / Submit Calculation
- After submission: success message that the record is saved anonymously

---

## 10. Calculation functions

Create reusable utility functions on the backend and preferably also a frontend preview utility. The backend result must be treated as the final trusted value.

### JavaScript utility example

```js
function roundToTwo(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

function calculateVehicleCarbon({ kmTravelled, vehicleType, fuelType }) {
  const km = Number(kmTravelled);

  if (!Number.isFinite(km) || km <= 0) {
    throw new Error('Kilometers travelled must be greater than 0.');
  }

  if (vehicleType === 'twoWheeler') {
    return {
      carbonKg: roundToTwo((km / 35) * 2.31),
      fuelType: 'petrol',
      formulaUsed: '(kmTravelled / 35) * 2.31'
    };
  }

  if (vehicleType === 'fourWheeler') {
    if (fuelType === 'petrol') {
      return {
        carbonKg: roundToTwo((km / 13) * 2.31),
        fuelType: 'petrol',
        formulaUsed: '(kmTravelled / 13) * 2.31'
      };
    }

    if (fuelType === 'diesel') {
      return {
        carbonKg: roundToTwo((km / 15) * 2.68),
        fuelType: 'diesel',
        formulaUsed: '(kmTravelled / 15) * 2.68'
      };
    }
  }

  throw new Error('Invalid vehicle or fuel selection.');
}

function calculateElectricityCarbonSaved({ monthlyUnits, zeroHours }) {
  const units = Number(monthlyUnits);
  const hours = Number(zeroHours);

  if (!Number.isFinite(units) || units < 0) {
    throw new Error('Monthly units must be 0 or greater.');
  }

  if (!Number.isFinite(hours) || hours < 0) {
    throw new Error('Zero-use hours must be 0 or greater.');
  }

  return {
    carbonSavedKg: roundToTwo(units * hours * 0.001134),
    formulaUsed: 'monthlyUnits * zeroHours * 0.001134'
  };
}
```

---

## 11. Data collection requirements

Because there is no login system, collect only calculation-related and non-sensitive data.

### Common fields for all records
- `calculatorType`: `vehicle` or `electricity`
- `district`: optional or required dropdown for Rajasthan district
- `userCategory`: optional dropdown such as Citizen, Student, Business, Factory, Office, Other
- `resultKg`: final result in kg
- `formulaUsed`: string
- `createdAt`: timestamp
- `updatedAt`: timestamp

### Vehicle-specific fields
- `kmTravelled`
- `vehicleType`: `twoWheeler` or `fourWheeler`
- `fuelType`: `petrol` or `diesel`
- `carbonKg`

### Electricity-specific fields
- `monthlyUnits`
- `zeroHours`
- `carbonSavedKg`

### Do not collect
- Name
- Phone number
- Email
- Aadhaar
- Exact address
- Password
- Login credentials
- User profile photo
- Any sensitive personal information

---

## 12. MongoDB schema suggestion

Create a Mongoose model named `Calculation`.

```js
const calculationSchema = new mongoose.Schema(
  {
    calculatorType: {
      type: String,
      enum: ['vehicle', 'electricity'],
      required: true
    },

    district: {
      type: String,
      trim: true,
      default: 'Not specified'
    },

    userCategory: {
      type: String,
      enum: ['Citizen', 'Student', 'Business', 'Factory', 'Office', 'Other', 'Not specified'],
      default: 'Not specified'
    },

    vehicle: {
      kmTravelled: Number,
      vehicleType: {
        type: String,
        enum: ['twoWheeler', 'fourWheeler']
      },
      fuelType: {
        type: String,
        enum: ['petrol', 'diesel']
      },
      carbonKg: Number
    },

    electricity: {
      monthlyUnits: Number,
      zeroHours: Number,
      carbonSavedKg: Number
    },

    resultKg: {
      type: Number,
      required: true
    },

    resultLabel: {
      type: String,
      default: 'kg'
    },

    formulaUsed: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);
```

Use schema validation carefully so that vehicle fields are required only when `calculatorType` is `vehicle`, and electricity fields are required only when `calculatorType` is `electricity`.

---

## 13. Backend REST API requirements

Create an Express.js backend with routes under `/api`.

### Health route
```http
GET /api/health
```

Response:
```json
{
  "status": "ok",
  "message": "Carbon calculator API is running"
}
```

### Create calculation route
```http
POST /api/calculations
```

Purpose:
- Receive calculator form data
- Validate input
- Calculate result on the server
- Save record to MongoDB
- Return saved result

#### Vehicle request example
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

#### Vehicle response example
```json
{
  "success": true,
  "message": "Calculation saved successfully.",
  "data": {
    "calculatorType": "vehicle",
    "resultKg": 21.32,
    "resultLabel": "kg",
    "formulaUsed": "(kmTravelled / 13) * 2.31",
    "vehicle": {
      "kmTravelled": 120,
      "vehicleType": "fourWheeler",
      "fuelType": "petrol",
      "carbonKg": 21.32
    }
  }
}
```

#### Electricity request example
```json
{
  "calculatorType": "electricity",
  "district": "Jodhpur",
  "userCategory": "Factory",
  "electricity": {
    "monthlyUnits": 1000,
    "zeroHours": 10
  }
}
```

#### Electricity response example
```json
{
  "success": true,
  "message": "Calculation saved successfully.",
  "data": {
    "calculatorType": "electricity",
    "resultKg": 11.34,
    "resultLabel": "kg",
    "formulaUsed": "monthlyUnits * zeroHours * 0.001134",
    "electricity": {
      "monthlyUnits": 1000,
      "zeroHours": 10,
      "carbonSavedKg": 11.34
    }
  }
}
```

### Dashboard summary route
```http
GET /api/dashboard/summary
```

Purpose:
Return dashboard overview numbers.

Response should include:
```json
{
  "success": true,
  "data": {
    "totalSubmissions": 1240,
    "totalVehicleCarbonKg": 8500.75,
    "totalElectricitySavedKg": 3200.50,
    "totalCarbonValueKg": 11701.25,
    "vehicleSubmissionCount": 810,
    "electricitySubmissionCount": 430,
    "averageResultKg": 9.44
  }
}
```

### Dashboard chart data route
```http
GET /api/dashboard/charts
```

Support optional query filters:
```http
/api/dashboard/charts?from=2025-01-01&to=2025-12-31&district=Jaipur&type=vehicle
```

Response should include:
- Time series data by date/month
- Category-wise counts
- Vehicle type distribution
- Fuel type distribution
- District-wise result totals if district is collected

Example response:
```json
{
  "success": true,
  "data": {
    "timeSeries": [
      { "date": "2025-01", "vehicleKg": 1200, "electricityKg": 450, "submissions": 110 },
      { "date": "2025-02", "vehicleKg": 1350, "electricityKg": 510, "submissions": 128 }
    ],
    "calculatorTypeDistribution": [
      { "name": "Vehicle", "value": 810 },
      { "name": "Electricity", "value": 430 }
    ],
    "vehicleTypeDistribution": [
      { "name": "Two Wheeler", "value": 520 },
      { "name": "Four Wheeler", "value": 290 }
    ],
    "fuelTypeDistribution": [
      { "name": "Petrol", "value": 700 },
      { "name": "Diesel", "value": 110 }
    ],
    "districtWiseTotals": [
      { "district": "Jaipur", "totalKg": 2300, "submissions": 250 },
      { "district": "Jodhpur", "totalKg": 1600, "submissions": 180 }
    ]
  }
}
```

### Recent anonymous calculations route
```http
GET /api/dashboard/recent
```

Purpose:
Show latest anonymous submissions without personal details.

Response example:
```json
{
  "success": true,
  "data": [
    {
      "calculatorType": "vehicle",
      "district": "Jaipur",
      "resultKg": 12.45,
      "createdAt": "2025-01-15T10:20:00.000Z"
    },
    {
      "calculatorType": "electricity",
      "district": "Kota",
      "resultKg": 8.76,
      "createdAt": "2025-01-15T09:50:00.000Z"
    }
  ]
}
```

### Optional API routes
```http
GET /api/calculations
```
For development only or limited public recent entries. Do not expose unnecessary raw data.

```http
DELETE /api/calculations/:id
```
Do not implement this unless an admin system is added later. Since the current app has no login system, avoid public delete routes.

---

## 14. Dashboard requirements

The public dashboard should look like a professional analytics dashboard similar to the shared dashboard reference. It should be modern, clean, and card-based.

### Dashboard layout
At the top:
- App logo/title
- Navigation links: Home, Calculator, Dashboard, About
- No login button

Dashboard header:
- Title: **Public Carbon Impact Dashboard**
- Subtitle: **Anonymous calculation insights from Rajasthan citizens**
- Date range filter
- District filter
- Calculator type filter

### KPI cards
Create beautiful dashboard cards with icons and short labels.

Required KPI cards:
1. **Total Submissions**
2. **Total Vehicle Carbon** in kg
3. **Total Electricity Carbon Saved** in kg
4. **Total Carbon Value** in kg
5. **Average Result** in kg
6. **Most Used Calculator Type**

Optional KPI cards:
- Most selected vehicle type
- Most selected fuel type
- Top district by submissions
- Today’s submissions

### Main chart section
Create one large chart card:

**Monthly Carbon Trend**
- Line chart or area chart
- Show vehicle carbon kg and electricity saved kg over time
- Include submissions count if possible

### Secondary chart cards
Create smaller chart cards:

1. **Calculator Type Distribution**
   - Donut or pie chart
   - Vehicle vs Electricity

2. **Vehicle Type Usage**
   - Bar chart
   - Two-wheeler vs Four-wheeler

3. **Fuel Type Usage**
   - Donut/pie chart or horizontal bar
   - Petrol vs Diesel

4. **District-wise Carbon Value**
   - Bar chart or table
   - Show top 5 or top 10 districts

5. **Recent Anonymous Activity**
   - Table/list showing calculator type, district, result in kg, date/time
   - Do not show personal information

### Dashboard style
Use:
- White/off-white cards on light background
- Rounded corners
- Soft shadows
- Thin borders
- Green highlights
- Subtle chart colors
- Top filter pills
- Dashboard widgets like the shared reference

### Dashboard empty state
If no data exists yet, show:
> No public calculations yet. Be the first to calculate your carbon impact.

Add a CTA button:
> Start Calculating

### Dashboard loading state
Show skeleton cards or simple loading placeholders.

---

## 15. Navigation requirements

Navbar items:
- Home
- Calculator
- Dashboard
- About / Guide

Do not include:
- Login
- Signup
- Logout
- Profile
- Admin

Navbar design:
- Minimal
- Sticky or fixed top is acceptable
- Use deep green logo text
- Active nav link should be highlighted
- Mobile hamburger menu

---

## 16. Suggested frontend folder structure

```txt
client/
  src/
    api/
      axiosClient.js
      calculationApi.js
      dashboardApi.js
    assets/
      images/
    components/
      layout/
        Navbar.jsx
        Footer.jsx
        PageShell.jsx
      common/
        Button.jsx
        Card.jsx
        SectionHeading.jsx
        Badge.jsx
        StatCard.jsx
        LoadingSkeleton.jsx
      home/
        HeroSection.jsx
        WebsiteGuide.jsx
        ModuleCards.jsx
      calculator/
        CalculatorTabs.jsx
        VehicleCalculatorForm.jsx
        ElectricityCalculatorForm.jsx
        ResultCard.jsx
        FormulaBox.jsx
      dashboard/
        DashboardFilters.jsx
        KpiGrid.jsx
        TrendChart.jsx
        DistributionChart.jsx
        VehicleChart.jsx
        DistrictChart.jsx
        RecentActivity.jsx
      about/
        FormulaGuide.jsx
        FAQ.jsx
    pages/
      Home.jsx
      Calculator.jsx
      Dashboard.jsx
      About.jsx
      NotFound.jsx
    utils/
      calculations.js
      formatters.js
      constants.js
    App.jsx
    main.jsx
    index.css
```

---

## 17. Suggested backend folder structure

```txt
server/
  src/
    config/
      db.js
    controllers/
      calculationController.js
      dashboardController.js
    middleware/
      errorHandler.js
      validateRequest.js
      rateLimiter.js
    models/
      Calculation.js
    routes/
      calculationRoutes.js
      dashboardRoutes.js
      healthRoutes.js
    utils/
      calculations.js
      dashboardAggregations.js
      validators.js
    app.js
    server.js
  .env.example
  package.json
```

---

## 18. Environment variables

Create `.env.example` files.

### Server `.env.example`

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/rajasthan-carbon-calculator
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### Client `.env.example`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 19. Form UX details

### Vehicle form fields
- District dropdown
- User category dropdown
- Kilometers travelled input
- Vehicle type radio cards:
  - Two Wheeler
  - Four Wheeler
- Fuel type selector:
  - Petrol
  - Diesel
- If Two Wheeler selected:
  - Fuel type automatically becomes Petrol
  - Diesel option disabled or hidden
- Submit button: **Calculate Carbon**

### Electricity form fields
- District dropdown
- User category dropdown
- Monthly electricity units input
- Zero-use hours input
- Submit button: **Calculate Carbon Saved**

### Result behavior
After calculation:
- Show result immediately in a highlighted card
- Save to MongoDB through API
- Show success message after database save
- Provide buttons:
  - Calculate Again
  - View Dashboard

### Result card UI
Use a strong visual card:
- Large number, e.g. `12.45 kg`
- Small label, e.g. `Estimated Carbon Value`
- Formula used
- Input summary
- Green success badge

---

## 20. Content and copywriting tone

The tone should be:
- Clear
- Simple
- Trustworthy
- Environmental
- Suitable for government/public awareness
- Not too promotional

Avoid long paragraphs. Use short sections and simple words.

### Sample content

#### Home hero
> Calculate your carbon impact and support a cleaner Rajasthan. Use simple travel and electricity data to understand your carbon value in kilograms.

#### Calculator intro
> Select a calculator, enter your details, and get your result instantly. Your anonymous result helps build public awareness through the dashboard.

#### Dashboard intro
> This dashboard shows anonymous carbon calculation insights submitted by users. It helps visualize awareness and participation across calculator categories.

#### About page
> This tool is designed for public awareness. It uses predefined formulas to calculate carbon values from vehicle fuel use and electricity saving hours. No personal login is required.

---

## 21. Formula guide page content

Create a formula guide section with cards.

### Vehicle formulas

**Two Wheeler - Petrol**
```txt
Carbon kg = (Kilometers travelled / 35) × 2.31
```

**Four Wheeler - Petrol**
```txt
Carbon kg = (Kilometers travelled / 13) × 2.31
```

**Four Wheeler - Diesel**
```txt
Carbon kg = (Kilometers travelled / 15) × 2.68
```

### Electricity formula

**Electricity Carbon Saved**
```txt
Carbon saved kg = Monthly units × Zero-use hours × 0.001134
```

Add note:
> The app uses the formulas provided in the project requirement. Results are rounded to two decimal places and shown in kilograms.

---

## 22. Public dashboard aggregation logic

Use MongoDB aggregation pipelines.

### Summary data
Calculate:
- Total submissions
- Total vehicle result kg
- Total electricity result kg
- Total result kg
- Average result kg
- Count by calculator type
- Count by vehicle type
- Count by fuel type

### Time series
Group by month or date:
- Month/date
- Total vehicle kg
- Total electricity saved kg
- Total submissions

### District data
If district is collected:
- Group by district
- Total kg
- Submissions count
- Average result

### Recent activity
Return last 10 records:
- Calculator type
- District
- Result kg
- Created date

Do not return internal IDs if not needed.
Do not return any sensitive data.

---

## 23. Security and privacy requirements

Since this is a public form without login, add basic security:

- Validate every input on backend
- Use Helmet
- Use CORS with allowed frontend URL
- Use rate limiting on POST `/api/calculations`
- Sanitize text fields
- Limit request body size
- Do not expose MongoDB connection string
- Use `.env` files
- Do not collect personal information
- Use aggregated dashboard data for public display

Recommended rate limit:
- 100 requests per 15 minutes per IP for general API
- 20 calculation submissions per 15 minutes per IP for POST route

---

## 24. Accessibility requirements

The UI should be accessible:

- All inputs must have labels
- Buttons must be keyboard accessible
- Color contrast must be readable
- Charts should have titles and descriptions
- Use alt text for images
- Do not rely on color alone for meaning
- Provide clear error messages
- Use semantic HTML where possible

---

## 25. Testing requirements

Add basic tests or manual test cases for formulas.

### Formula test cases

#### Vehicle test 1
Input:
- kmTravelled = 35
- vehicleType = twoWheeler
- fuelType = petrol auto-selected

Expected:
```txt
(35 / 35) * 2.31 = 2.31 kg
```

#### Vehicle test 2
Input:
- kmTravelled = 13
- vehicleType = fourWheeler
- fuelType = petrol

Expected:
```txt
(13 / 13) * 2.31 = 2.31 kg
```

#### Vehicle test 3
Input:
- kmTravelled = 15
- vehicleType = fourWheeler
- fuelType = diesel

Expected:
```txt
(15 / 15) * 2.68 = 2.68 kg
```

#### Electricity test 1
Input:
- monthlyUnits = 1000
- zeroHours = 10

Expected:
```txt
1000 * 10 * 0.001134 = 11.34 kg
```

### UI test cases
- Two-wheeler auto-selects petrol
- Four-wheeler requires petrol/diesel selection
- Negative values are blocked
- Dashboard shows empty state when no records exist
- Dashboard updates after new record submission
- Mobile layout is readable

---

## 26. Dashboard visual specification

Build the dashboard with this structure:

```txt
 ---------------------------------------------------------
| Navbar: Logo | Home | Calculator | Dashboard | About    |
 ---------------------------------------------------------
| Public Carbon Impact Dashboard                          |
| Anonymous calculation insights from Rajasthan citizens   |
| Filters: Date Range | District | Calculator Type         |
 ---------------------------------------------------------
| KPI Card 1 | KPI Card 2 | KPI Card 3 | KPI Card 4          |
 ---------------------------------------------------------
| Large Monthly Trend Chart                                |
 ---------------------------------------------------------
| Calculator Distribution | Vehicle Type Usage             |
 ---------------------------------------------------------
| Fuel Type Usage        | District-wise Carbon Value       |
 ---------------------------------------------------------
| Recent Anonymous Activity                                |
 ---------------------------------------------------------
```

### Dashboard card styling
- Border radius: 18px to 28px
- Background: `#FFFDF1` or very light green/cream
- Border: subtle `rgba(6, 64, 43, 0.12)`
- Shadow: soft, not heavy
- Icons in circular green/sage badges
- Large numbers in deep green
- Small labels in muted text

### Dashboard chart styling
- Use soft green and amber chart tones
- Avoid too many colors
- Keep legends readable
- Use grid lines lightly
- Use rounded chart containers

---

## 27. Suggested routing

Frontend routes:

```txt
/                 -> Home page
/calculator        -> Calculator page
/dashboard         -> Public dashboard page
/about             -> About and formula guide page
*                  -> 404 page
```

Backend routes:

```txt
/api/health
/api/calculations
/api/dashboard/summary
/api/dashboard/charts
/api/dashboard/recent
```

---

## 28. UX flow

### User flow: vehicle calculator
1. User opens website.
2. User clicks Start Calculating.
3. User selects Vehicle Calculator.
4. User selects district and user category.
5. User enters kilometers travelled.
6. User selects vehicle type.
7. If two-wheeler: petrol is auto-selected.
8. If four-wheeler: user selects petrol or diesel.
9. User clicks Calculate Carbon.
10. App displays result in kg.
11. App saves data in MongoDB.
12. User can view public dashboard.

### User flow: electricity calculator
1. User opens Calculator page.
2. User selects Electricity Calculator.
3. User selects district and user category.
4. User enters monthly electricity units.
5. User enters zero-use hours.
6. User clicks Calculate Carbon Saved.
7. App displays result in kg.
8. App saves data in MongoDB.
9. Dashboard reflects aggregated data.

---

## 29. Important implementation notes

- Server-side calculation is mandatory. Do not rely only on frontend calculation.
- Frontend can show a preview, but backend must calculate again before saving.
- All results must be saved in kg.
- All displayed values should be rounded to 2 decimals.
- Dashboard must use live data from backend APIs.
- No dummy values on production dashboard except when showing empty state.
- Add sample seed data only for development/demo if required.
- Do not create login, signup, admin, password, JWT, or OAuth features.
- Do not store sensitive user information.
- Keep the UI minimal and professional.

---

## 30. Recommended package list

### Frontend packages
```bash
npm install react-router-dom axios recharts lucide-react
npm install -D tailwindcss postcss autoprefixer
```

Optional:
```bash
npm install framer-motion
```

### Backend packages
```bash
npm install express mongoose cors dotenv helmet express-rate-limit compression
npm install -D nodemon
```

Optional validation:
```bash
npm install zod
```

---

## 31. README requirements

Create a clear README with:

- Project title
- Project purpose
- Tech stack
- Features
- Formula details
- Folder structure
- Environment variables
- Setup instructions
- API endpoints
- Dashboard explanation
- No-login privacy note
- Screenshots section placeholder

### README setup commands
Include commands like:

```bash
# Backend
cd server
npm install
npm run dev

# Frontend
cd client
npm install
npm run dev
```

---

## 32. Final expected deliverables

Build and provide:

1. Complete MERN stack source code
2. React frontend with multi-page routing
3. Express backend with REST APIs
4. MongoDB/Mongoose database model
5. Vehicle calculator
6. Electricity calculator
7. Public dashboard with charts
8. Responsive nature-themed UI
9. No login system
10. Environment variable examples
11. README documentation
12. Formula test cases or test notes

---

## 33. High-priority checklist

Before finishing the project, verify:

- [ ] No login or signup exists anywhere
- [ ] Navbar does not include Login
- [ ] Vehicle calculator works
- [ ] Two-wheeler auto-selects petrol
- [ ] Four-wheeler asks for fuel type
- [ ] Electricity calculator works
- [ ] All results are in kg
- [ ] Data is saved to MongoDB
- [ ] Dashboard is public
- [ ] Dashboard uses database data
- [ ] Dashboard has KPI cards and charts
- [ ] UI uses green/nature theme
- [ ] Landing page only has hero, guide, and task-related content
- [ ] App is responsive
- [ ] Backend validates all input
- [ ] No personal sensitive data is collected

---

## 34. Final instruction to developer/AI

Create the full MERN stack web application based on this specification. Keep the app clean, polished, and production-ready. The most important goals are accurate formula implementation, anonymous database storage, public dashboard visibility, and a minimal green nature-inspired UI suitable for a Rajasthan environmental awareness project.

Do not add features that were not requested, especially login/authentication. Focus on the calculator, database storage, and dashboard.
