# Detailed Prompt: Advanced Dashboard, Leaderboard & Certificate Generation for Rajasthan Carbon Emission Calculator

## 1. Copy-paste prompt for the developer / AI code generator

You are an expert MERN stack full-stack developer, product designer, dashboard architect, and UI/UX specialist. Upgrade the existing **Rajasthan State Pollution Control Board Carbon Emission Calculator** web application into a more professional, advanced, understandable, and visually attractive public platform.

The existing project is a MERN stack multi-page web application where people of Rajasthan can calculate carbon emission / carbon saving values using:

1. **Vehicle fuel calculation** for petrol and diesel travel.
2. **Electricity carbon saving calculation** based on monthly electricity units and zero-use hours.

The app already has:

- No login system.
- Public pages.
- Calculator pages.
- MongoDB database connectivity.
- Green nature-based UI theme.
- Fixed-position dynamic chatbot.
- Public dashboard.

Now improve the dashboard and add two major features:

1. **Advanced public dashboard** that is attractive, meaningful, easy to understand, and not basic.
2. **Leaderboard tab** where top-performing people are shown based on carbon saving performance.
3. **Certificate generation system** where users can generate a downloadable certificate based on their contribution / performance.

The final dashboard should look modern like a clean analytics SaaS dashboard, but with a nature-inspired green theme similar to the shared UI references. It should be visually rich, but still simple enough for normal citizens to understand.

---

## 2. Very important project rules

### 2.1 No login system

Do not add login, signup, password, user profile, admin authentication, or protected dashboard pages.

The complete application must remain public.

Users should be able to:

1. Open the website.
2. Use calculators.
3. Submit calculation data.
4. View dashboard.
5. View leaderboard.
6. Generate certificate.

All without creating an account.

### 2.2 Use anonymous participant identity instead of login

Because there is no login system, use a simple anonymous participant system.

When a user first submits a calculation, generate a random participant code and store it in browser local storage.

Example:

```js
participantCode = "RCM-" + randomReadableCode;
```

Example participant codes:

```text
RCM-JPR-8F2K9
RCM-UDR-51XQ2
RCM-KOT-92MN4
```

The participant code should be used to connect multiple submissions from the same browser/device.

This participant code is not a login. It is only a local tracking ID for ranking and certificate generation.

### 2.3 Optional display name

For leaderboard and certificate, allow the user to enter a **display name**.

This field should be optional.

If the user does not enter a name, show the user as:

```text
Green Citizen #1234
```

Do not ask for sensitive personal information like:

- Aadhaar number
- Phone number
- Email address
- Full home address
- Password
- Government ID

### 2.4 Privacy rule

The dashboard and leaderboard are public, so never show private information.

Show only:

- Display name or anonymous name
- District
- User category
- Carbon saved in kg
- Eco score
- Badge level
- Rank

Do not show exact contact information, IP address, device information, or any sensitive data.

### 2.5 Government branding safety

Use the project name and theme suitable for Rajasthan State Pollution Control Board, but do not create fake signatures, fake official seals, or unauthorized official claims.

For certificate design, use placeholders like:

```text
Authorized Signature Placeholder
RSPCB / Project Coordinator Placeholder
```

Use a note in the prompt:

```text
Official logo, seal, and signature should be added only after permission from the concerned authority.
```

---

## 3. Updated project name

Use this name throughout the dashboard:

```text
Rajasthan Carbon Mitra
```

Subtitle:

```text
Carbon Emission & Saving Calculator
```

Dashboard name:

```text
Green Impact Dashboard
```

Leaderboard name:

```text
Green Leaderboard
```

Certificate name:

```text
Certificate of Green Contribution
```

---

## 4. Tech stack

Use the MERN stack.

### Frontend

- React.js with Vite
- React Router DOM
- Tailwind CSS
- Recharts for charts
- Axios for API calls
- Framer Motion for small animations
- React Icons or Lucide React for icons
- html2canvas only if needed on frontend preview
- Browser localStorage for anonymous participant code

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- PDFKit or Puppeteer for certificate PDF generation
- QR code package for certificate verification QR
- Helmet for security headers
- CORS configuration
- Express rate limiter for certificate generation and submissions

### Database

- MongoDB Atlas or local MongoDB

### Optional but useful

- React Query or TanStack Query for dashboard API data fetching
- Day.js for date formatting
- Mongoose aggregation pipelines for dashboard analytics

---

## 5. Existing calculator formulas

Keep the original formulas exactly as per the project requirement.

### 5.1 Vehicle calculation inputs

Fields:

- `distanceKm`
- `vehicleType`
- `fuelType`

Vehicle type options:

```text
2-wheeler
4-wheeler
```

Fuel type rules:

- If vehicle type is `2-wheeler`, fuel type should automatically be selected as `petrol`.
- If vehicle type is `4-wheeler`, user should choose either `petrol` or `diesel`.

### 5.2 Vehicle emission formulas

For 2-wheeler petrol:

```text
carbonEmissionKg = (distanceKm / 35) * 2.31
```

For 4-wheeler petrol:

```text
carbonEmissionKg = (distanceKm / 13) * 2.31
```

For 4-wheeler diesel:

```text
carbonEmissionKg = (distanceKm / 15) * 2.68
```

### 5.3 Electricity saving inputs

Fields:

- `monthlyUnits`
- `zeroHours`

Meaning:

- `monthlyUnits` means electricity units used in a month.
- `zeroHours` means how many hours electricity was not used / saved.

### 5.4 Electricity carbon saving formula

```text
carbonSavedKg = monthlyUnits * zeroHours * 0.001134
```

All final values must be displayed in **kg CO₂**.

---

## 6. Advanced dashboard vision

The existing dashboard is too basic. Replace it with a clean, advanced, attractive, and understandable dashboard.

The dashboard should help users understand:

- How many people have used the platform.
- How much carbon has been emitted through vehicle calculations.
- How much carbon has been saved through electricity calculations.
- Which districts are participating the most.
- Which user categories are most active.
- Which fuel type creates more emissions.
- Which vehicle type creates more emissions.
- How carbon savings are improving over time.
- Who are the top green contributors.

The dashboard should not feel like a simple table. It should feel like a complete analytics product.

---

## 7. Dashboard UI style

Use a minimal, modern, green, nature-inspired UI.

Use these colors strongly:

```css
--primary-light: #E4DFB5;
--primary-green: #C3CC9B;
--deep-green: #0B3D2E;
--dark-green: #073126;
--soft-bg: #F8F7EC;
--card-bg: #FFFFFF;
--muted-text: #6B705C;
--success-green: #2E7D32;
--warning-yellow: #D6A21E;
--danger-soft: #B85C38;
```

### 7.1 Visual style requirements

Use:

- Rounded cards
- Soft shadows
- Clean spacing
- Light glass effect where suitable
- Green gradient highlights
- Nature leaf icons
- Minimal line icons
- Smooth hover states
- Dashboard cards like modern SaaS dashboards
- Responsive grid layout
- Good empty states
- Clear loading skeletons

### 7.2 Inspired by shared UI references

The dashboard should combine:

1. The clean analytics card style from the dashboard reference image.
2. The nature-based green design from the Rootly-style reference image.

It should not copy exactly, but should follow the same visual feeling:

- Modern dashboard layout
- White / cream background
- Green highlights
- Large readable numbers
- Smooth charts
- Minimal navigation
- Professional spacing

---

## 8. Dashboard layout structure

Create dashboard page route:

```text
/dashboard
```

The dashboard should have a top dashboard navigation with tabs:

```text
Overview
Fuel Analysis
Electricity Savings
District Insights
Leaderboard
Certificates
```

These can be implemented as tabs inside the dashboard page or separate routes.

Recommended routes:

```text
/dashboard
/dashboard/fuel
/dashboard/electricity
/dashboard/districts
/dashboard/leaderboard
/dashboard/certificates
```

Both approaches are acceptable, but the UI should feel like one connected dashboard experience.

---

## 9. Dashboard top section

At the top of the dashboard, show:

### 9.1 Header

Title:

```text
Green Impact Dashboard
```

Subtitle:

```text
Real-time public insights from Rajasthan Carbon Mitra calculations.
```

Right side controls:

- Date range filter
- District filter
- User category filter
- Refresh button

### 9.2 Date range filter options

```text
Today
Last 7 Days
Last 30 Days
This Month
This Year
All Time
```

Default:

```text
Last 30 Days
```

### 9.3 District filter

Dropdown with Rajasthan districts.

Include option:

```text
All Rajasthan
```

District examples:

```text
Jaipur
Jodhpur
Udaipur
Kota
Ajmer
Bikaner
Alwar
Bharatpur
Sikar
Pali
Bhilwara
Chittorgarh
Jaisalmer
Barmer
Tonk
Other
```

### 9.4 User category filter

Options:

```text
All Users
Citizen
Student
Business
Factory
Office
Other
```

---

## 10. Dashboard KPI cards

Create advanced KPI cards at the top. Each card should have an icon, big number, label, small explanation, and comparison indicator.

### Required KPI cards

#### Card 1: Total Calculations

Shows total number of submitted calculations.

Example:

```text
12,480
Total Calculations
Vehicle + Electricity records submitted by citizens.
```

#### Card 2: Total Carbon Saved

Shows sum of all electricity-based carbon savings.

Example:

```text
4,820.52 kg
Carbon Saved
Total carbon saved through electricity zero-use efforts.
```

#### Card 3: Total Vehicle Emission

Shows sum of all vehicle fuel emissions.

Example:

```text
2,940.18 kg
Vehicle Emission
Carbon emission calculated from petrol and diesel travel.
```

#### Card 4: Net Green Impact

Shows:

```text
netGreenImpactKg = totalCarbonSavedKg - totalVehicleEmissionKg
```

If positive, show green.
If negative, show amber or red-soft.

Example:

```text
+1,880.34 kg
Net Green Impact
Savings minus vehicle emissions.
```

#### Card 5: Active Districts

Shows number of districts with at least one calculation.

Example:

```text
28
Active Districts
Districts participating in the carbon awareness campaign.
```

#### Card 6: Top District

Shows district with highest total carbon saved or highest participation.

Example:

```text
Jaipur
Top District
Leading district by carbon saving contribution.
```

#### Card 7: Average Carbon Saved Per Entry

Formula:

```text
averageSavedKg = totalCarbonSavedKg / electricityCalculationCount
```

#### Card 8: Average Vehicle Emission Per Trip

Formula:

```text
averageVehicleEmissionKg = totalVehicleEmissionKg / vehicleCalculationCount
```

---

## 11. Dashboard overview tab

The overview tab should be easy to understand and visually attractive.

### 11.1 Main analytics sections

Include these sections:

1. KPI cards
2. Carbon saved vs vehicle emission trend chart
3. Category-wise contribution chart
4. District participation chart
5. Recent green activity feed
6. Simple explanation panel
7. Leaderboard preview

---

## 12. Main chart: carbon saved vs vehicle emission trend

Create a large chart card.

Title:

```text
Carbon Impact Trend
```

Subtitle:

```text
Comparison of carbon saved and vehicle emission over time.
```

Chart type:

- Line chart or area chart

Data:

- X-axis: date
- Y-axis: kg CO₂
- Line 1: carbon saved
- Line 2: vehicle emission
- Optional line 3: net green impact

Tooltip should show:

```text
Date: 12 Aug 2026
Carbon Saved: 45.21 kg
Vehicle Emission: 22.14 kg
Net Impact: +23.07 kg
```

Add a simple interpretation below the chart:

```text
When the green saved line stays above the emission line, the community is creating a positive green impact.
```

---

## 13. Category-wise contribution chart

Create a chart showing user category contribution.

Title:

```text
Contribution by User Category
```

Chart type:

- Donut chart or bar chart

Categories:

- Citizen
- Student
- Business
- Factory
- Office
- Other

Metrics:

- Number of calculations
- Total carbon saved
- Total vehicle emission

Allow toggle:

```text
By Records
By Carbon Saved
By Emission
```

---

## 14. District participation chart

Create a dashboard card for district-wise participation.

Title:

```text
District Participation
```

Chart type:

- Horizontal bar chart

Show top 10 districts by:

- Total calculations
- Total carbon saved
- Total net impact

Allow sorting options:

```text
Most Active
Highest Carbon Saved
Best Net Impact
```

Each row should show:

```text
District name | records | saved kg | rank
```

---

## 15. Recent green activity feed

Add a card showing latest anonymous calculation activities.

Title:

```text
Recent Green Activities
```

Do not show private details.

Example activity items:

```text
A citizen from Jaipur saved 2.31 kg CO₂ through electricity zero-use.
A student from Kota calculated 5.46 kg CO₂ vehicle emission for a petrol 2-wheeler trip.
A factory user from Udaipur saved 18.42 kg CO₂ through electricity zero-use.
```

Each item should include:

- Small icon
- District
- Category
- Type of calculation
- Carbon value
- Time ago

Example:

```text
3 min ago
```

---

## 16. Explanation panel for normal users

Add an explanation card because the target users are general citizens.

Title:

```text
How to read this dashboard?
```

Content:

```text
Carbon Saved means the amount of CO₂ avoided through electricity saving actions.
Vehicle Emission means the CO₂ created by petrol or diesel travel.
Net Green Impact compares saved carbon with emitted carbon.
A positive value means the community saved more carbon than it emitted in submitted records.
```

Keep it short and simple.

Add icons for:

- Saved
- Emitted
- Net Impact
- District Rank

---

## 17. Fuel Analysis tab

Create a separate tab/page for vehicle data.

Route:

```text
/dashboard/fuel
```

### 17.1 Fuel tab purpose

Show vehicle-based carbon emission insights.

### 17.2 KPI cards for fuel tab

Show:

1. Total vehicle calculations
2. Total petrol emission
3. Total diesel emission
4. Average emission per trip
5. Most used vehicle type
6. Most used fuel type

### 17.3 Fuel charts

Add these charts:

#### Chart 1: Petrol vs Diesel Emission

Chart type:

- Donut chart or stacked bar

Values:

- Petrol emission kg
- Diesel emission kg

#### Chart 2: 2-wheeler vs 4-wheeler Usage

Chart type:

- Bar chart

Values:

- Number of 2-wheeler calculations
- Number of 4-wheeler calculations
- Average emission for each

#### Chart 3: Distance vs Emission

Chart type:

- Scatter chart or line chart

Purpose:

Show how travel distance affects carbon emission.

#### Chart 4: Fuel emission trend

Chart type:

- Area chart

X-axis:

- Date

Y-axis:

- kg CO₂ emission

### 17.4 Fuel insight cards

Add small insight cards such as:

```text
Diesel cars produce higher emission factor per litre, but mileage also affects total emissions.
2-wheelers usually create lower emission per km compared to 4-wheelers in this calculator.
Reducing unnecessary trips can directly reduce carbon footprint.
```

Keep the explanations user-friendly.

---

## 18. Electricity Savings tab

Create a separate tab/page for electricity savings.

Route:

```text
/dashboard/electricity
```

### 18.1 Electricity tab purpose

Show carbon saved through electricity zero-use hours.

### 18.2 KPI cards for electricity tab

Show:

1. Total electricity calculations
2. Total carbon saved
3. Average carbon saved per record
4. Average zero-use hours
5. Highest single saving entry
6. Top electricity-saving district

### 18.3 Electricity charts

Add these charts:

#### Chart 1: Carbon Saved Over Time

Chart type:

- Area chart

#### Chart 2: Monthly Units vs Carbon Saved

Chart type:

- Scatter chart

Purpose:

Show relation between monthly units, zero hours, and carbon saved.

#### Chart 3: Zero Hours Distribution

Chart type:

- Bar chart

Buckets:

```text
0-2 hours
3-5 hours
6-10 hours
11-20 hours
20+ hours
```

#### Chart 4: District-wise Electricity Saving

Chart type:

- Horizontal bar chart

Show top districts by saved kg.

### 18.4 Electricity insights

Add simple insights:

```text
Higher zero-use hours increase carbon saving.
Regular electricity saving habits can create a measurable environmental impact.
Factories and offices can save more by planning zero-use hours during non-working periods.
```

---

## 19. District Insights tab

Create a district insights page.

Route:

```text
/dashboard/districts
```

### 19.1 Purpose

Show district-wise public performance for Rajasthan.

### 19.2 District cards

Create cards for districts with:

- District name
- Total calculations
- Total carbon saved
- Total vehicle emission
- Net green impact
- Rank
- Top category

### 19.3 District ranking table

Columns:

```text
Rank
District
Total Records
Carbon Saved kg
Vehicle Emission kg
Net Impact kg
Top User Category
```

### 19.4 Optional Rajasthan map placeholder

If possible, include a simple Rajasthan map visualization.

If map implementation is not available, create a clean district leaderboard list instead.

The district insights should still look premium without a map.

---

## 20. Leaderboard feature

Add a dedicated leaderboard tab/page.

Route:

```text
/dashboard/leaderboard
```

Tab title:

```text
Green Leaderboard
```

Subtitle:

```text
Recognizing citizens and groups contributing to carbon saving across Rajasthan.
```

---

## 21. Leaderboard purpose

The leaderboard should show people who perform well in carbon saving activities.

Because the application has no login system, use anonymous participant codes and optional display names.

The leaderboard should motivate people, students, offices, factories, and citizens to save more carbon and participate in the campaign.

---

## 22. Leaderboard ranking logic

Do not rank people based only on high vehicle emission because that would reward pollution.

Rank users primarily by carbon saved from electricity saving records.

### 22.1 Main leaderboard metric

Use:

```text
totalCarbonSavedKg
```

Main ranking:

```text
Rank 1 = highest totalCarbonSavedKg
```

### 22.2 Secondary metric: Eco Score

Create an eco score for a more advanced ranking.

Recommended formula:

```js
ecoScore = Math.max(
  0,
  Math.round(
    totalCarbonSavedKg * 10 +
    electricityEntries * 5 +
    districtParticipationBonus -
    Math.min(totalVehicleEmissionKg * 1, totalCarbonSavedKg * 2)
  )
);
```

Where:

```js
districtParticipationBonus = entriesCount >= 5 ? 25 : 0;
```

Explanation:

- Carbon saving gives positive points.
- Repeated participation gives a small bonus.
- Vehicle emission slightly reduces score, but does not punish honest reporting too harshly.
- Score never goes below zero.

### 22.3 Alternative simple formula

If the developer wants a simpler leaderboard, use:

```js
ecoScore = Math.round(totalCarbonSavedKg * 10);
```

But the dashboard should still show vehicle emission separately.

### 22.4 Rank tie breaker

If two users have the same carbon saved amount:

1. Higher eco score wins.
2. Higher number of electricity entries wins.
3. Earlier participant creation date wins.

---

## 23. Leaderboard categories

Add filters/tabs inside the leaderboard:

```text
Overall
Students
Citizens
Businesses
Factories
Offices
District Champions
```

### 23.1 Overall leaderboard

Ranks all participants.

### 23.2 Student leaderboard

Shows only users with category `Student`.

### 23.3 Citizen leaderboard

Shows only users with category `Citizen`.

### 23.4 Business / Factory / Office leaderboards

Show category-specific rankings.

### 23.5 District Champions

Show the top participant from each district.

---

## 24. Leaderboard UI design

The leaderboard should not be a boring table only.

### 24.1 Top 3 podium

At the top, show a podium section for top 3 performers.

Design:

- Rank 1 in center, bigger card
- Rank 2 left
- Rank 3 right
- Badge icons
- Soft green gradient background
- Display name
- District
- Carbon saved kg
- Eco score
- Badge level

Example:

```text
#1 Green Citizen
Jaipur
482.50 kg CO₂ saved
Eco Score: 4,825
Gold Contributor
```

### 24.2 Leaderboard table

Below podium, show table for all ranked users.

Columns:

```text
Rank
Participant
District
Category
Carbon Saved kg
Vehicle Emission kg
Net Impact kg
Eco Score
Badge
Certificate
```

In the certificate column, show button:

```text
Generate Certificate
```

Only show this button if the user is eligible.

### 24.3 Current user highlight

If the current browser has a participant code in localStorage, highlight that row.

Show:

```text
Your Rank
```

Example:

```text
You are currently ranked #18 in Rajasthan.
```

### 24.4 Leaderboard filters

Add filters:

- District
- Category
- Time period
- Sort by

Sort options:

```text
Carbon Saved
Eco Score
Net Impact
Most Entries
Latest Contributors
```

### 24.5 Leaderboard empty state

If no data is available:

```text
No leaderboard records yet. Start by using the electricity saving calculator and become the first green contributor.
```

---

## 25. Badge system

Add badge levels based on carbon saved.

### 25.1 Badge levels

Use these levels:

#### Participation Badge

Eligibility:

```text
At least 1 valid calculation submitted
```

Label:

```text
Green Participant
```

#### Bronze Badge

Eligibility:

```text
carbonSavedKg >= 1 kg
```

Label:

```text
Bronze Green Contributor
```

#### Silver Badge

Eligibility:

```text
carbonSavedKg >= 10 kg
```

Label:

```text
Silver Green Contributor
```

#### Gold Badge

Eligibility:

```text
carbonSavedKg >= 50 kg
```

Label:

```text
Gold Green Contributor
```

#### Platinum Badge

Eligibility:

```text
carbonSavedKg >= 100 kg
```

Label:

```text
Platinum Green Champion
```

#### District Champion Badge

Eligibility:

```text
Rank 1 in district by total carbon saved
```

Label:

```text
District Green Champion
```

### 25.2 Badge display

Show badges in:

- Result page after calculation
- Dashboard leaderboard
- Certificate
- Participant summary card

---

## 26. Certificate generation feature

Add a certificate generation system.

Route:

```text
/dashboard/certificates
```

Also allow certificate generation from:

- Result page after a successful calculation
- Leaderboard row
- User contribution summary card

---

## 27. Certificate purpose

Users who participate and save carbon should be able to download a certificate.

The certificate should motivate users and make the platform more engaging.

Certificate should be useful for:

- Students
- Schools
- Awareness programs
- Citizens
- Factories
- Offices
- Green campaigns

---

## 28. Certificate eligibility

### 28.1 Participation certificate

Eligible if:

```text
User has submitted at least 1 valid calculation
```

Certificate title:

```text
Certificate of Green Participation
```

### 28.2 Contribution certificate

Eligible if:

```text
totalCarbonSavedKg >= 1 kg
```

Certificate title:

```text
Certificate of Green Contribution
```

### 28.3 Green Champion certificate

Eligible if:

```text
totalCarbonSavedKg >= 50 kg
```

Certificate title:

```text
Certificate of Green Achievement
```

### 28.4 District Champion certificate

Eligible if:

```text
participant is rank 1 in their district
```

Certificate title:

```text
District Green Champion Certificate
```

---

## 29. Certificate form

Before generating a certificate, show a modal or page asking for certificate details.

Fields:

```text
Name to print on certificate
District
User category
```

Rules:

- Name is required only for certificate generation.
- Do not ask for phone number or email.
- Add checkbox:

```text
I confirm that the entered name is correct for certificate generation.
```

- Add privacy note:

```text
Your certificate name will be used only for generating this certificate and verification record.
```

---

## 30. Certificate design

The certificate should be visually attractive and nature-themed.

### 30.1 Certificate size

Use A4 landscape PDF.

### 30.2 Certificate visual design

Use:

- Cream background `#F8F7EC`
- Green decorative border
- Leaf pattern corner design
- Soft watermark of leaf / tree
- Dark green headings
- Gold / green badge depending on achievement level
- QR code for verification
- Certificate ID
- Issue date

### 30.3 Certificate content structure

Certificate should include:

```text
Rajasthan Carbon Mitra
Carbon Emission & Saving Calculator

Certificate of Green Contribution

This certificate is proudly presented to
[USER NAME]

For contributing to environmental awareness and recording measurable carbon-saving action through the Rajasthan Carbon Mitra platform.

Carbon Saved: [TOTAL_SAVED_KG] kg CO₂
Eco Score: [ECO_SCORE]
Badge Level: [BADGE_LEVEL]
District: [DISTRICT]
Date of Issue: [DATE]
Certificate ID: [CERTIFICATE_ID]

Verify this certificate using the QR code or verification link.

Authorized Signature Placeholder
RSPCB / Project Coordinator Placeholder
```

### 30.4 Certificate footer disclaimer

Add a small footer:

```text
This certificate is generated based on self-submitted calculator data. Official seal and signature should be added only after approval from the concerned authority.
```

---

## 31. Certificate verification system

Add a public certificate verification page.

Route:

```text
/certificate/verify/:certificateId
```

When someone opens the verification URL, show:

```text
Certificate Verified
Name
Certificate ID
Badge Level
Carbon Saved kg
Eco Score
District
Issue Date
```

If certificate ID is invalid, show:

```text
Certificate not found or invalid.
```

### 31.1 QR code

The certificate PDF should include QR code linking to:

```text
/certificate/verify/:certificateId
```

---

## 32. Certificate download

After certificate generation, show:

- Preview card
- Download PDF button
- Copy verification link button
- Back to leaderboard button

Button text:

```text
Download Certificate
```

---

## 33. Certificate generation backend logic

Use backend endpoint:

```text
POST /api/certificates/generate
```

Request body:

```json
{
  "participantCode": "RCM-JPR-8F2K9",
  "nameOnCertificate": "Amit Sharma",
  "district": "Jaipur",
  "category": "Student"
}
```

Backend should:

1. Validate participant code.
2. Fetch participant totals.
3. Check eligibility.
4. Determine badge level.
5. Create unique certificate ID.
6. Generate QR code.
7. Generate PDF certificate.
8. Save certificate record in MongoDB.
9. Return PDF download URL and verification URL.

Response:

```json
{
  "success": true,
  "certificateId": "RCM-CERT-2026-8F2K9",
  "downloadUrl": "/api/certificates/download/RCM-CERT-2026-8F2K9",
  "verifyUrl": "/certificate/verify/RCM-CERT-2026-8F2K9",
  "badgeLevel": "Gold Green Contributor",
  "totalCarbonSavedKg": 52.84,
  "ecoScore": 528
}
```

---

## 34. Database models

Create or update MongoDB models.

---

## 35. Calculation model

File:

```text
backend/models/Calculation.js
```

Schema fields:

```js
{
  participantCode: {
    type: String,
    index: true
  },
  displayName: {
    type: String,
    default: null,
    trim: true
  },
  district: {
    type: String,
    default: "Other",
    index: true
  },
  userCategory: {
    type: String,
    enum: ["Citizen", "Student", "Business", "Factory", "Office", "Other"],
    default: "Citizen",
    index: true
  },
  calculationType: {
    type: String,
    enum: ["vehicle", "electricity"],
    required: true,
    index: true
  },

  // Vehicle fields
  distanceKm: Number,
  vehicleType: {
    type: String,
    enum: ["2-wheeler", "4-wheeler", null],
    default: null
  },
  fuelType: {
    type: String,
    enum: ["petrol", "diesel", null],
    default: null
  },
  vehicleEmissionKg: {
    type: Number,
    default: 0
  },

  // Electricity fields
  monthlyUnits: Number,
  zeroHours: Number,
  carbonSavedKg: {
    type: Number,
    default: 0
  },

  netImpactKg: {
    type: Number,
    default: 0
  },

  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  }
}
```

For vehicle records:

```text
netImpactKg = 0 - vehicleEmissionKg
```

For electricity records:

```text
netImpactKg = carbonSavedKg
```

---

## 36. Participant model

File:

```text
backend/models/Participant.js
```

Schema fields:

```js
{
  participantCode: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  displayName: {
    type: String,
    default: null,
    trim: true
  },
  district: {
    type: String,
    default: "Other",
    index: true
  },
  userCategory: {
    type: String,
    enum: ["Citizen", "Student", "Business", "Factory", "Office", "Other"],
    default: "Citizen",
    index: true
  },
  totalEntries: {
    type: Number,
    default: 0
  },
  electricityEntries: {
    type: Number,
    default: 0
  },
  vehicleEntries: {
    type: Number,
    default: 0
  },
  totalCarbonSavedKg: {
    type: Number,
    default: 0
  },
  totalVehicleEmissionKg: {
    type: Number,
    default: 0
  },
  netGreenImpactKg: {
    type: Number,
    default: 0
  },
  ecoScore: {
    type: Number,
    default: 0,
    index: true
  },
  badgeLevel: {
    type: String,
    default: "Green Participant"
  },
  districtRank: {
    type: Number,
    default: null
  },
  overallRank: {
    type: Number,
    default: null
  },
  lastContributionAt: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

---

## 37. Certificate model

File:

```text
backend/models/Certificate.js
```

Schema fields:

```js
{
  certificateId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  participantCode: {
    type: String,
    required: true,
    index: true
  },
  nameOnCertificate: {
    type: String,
    required: true,
    trim: true
  },
  district: {
    type: String,
    required: true
  },
  userCategory: {
    type: String,
    required: true
  },
  certificateType: {
    type: String,
    enum: [
      "Participation",
      "Green Contribution",
      "Green Achievement",
      "District Champion"
    ],
    required: true
  },
  badgeLevel: {
    type: String,
    required: true
  },
  totalCarbonSavedKg: {
    type: Number,
    default: 0
  },
  totalVehicleEmissionKg: {
    type: Number,
    default: 0
  },
  netGreenImpactKg: {
    type: Number,
    default: 0
  },
  ecoScore: {
    type: Number,
    default: 0
  },
  verificationUrl: {
    type: String,
    required: true
  },
  pdfPath: {
    type: String,
    required: true
  },
  issuedAt: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ["active", "revoked"],
    default: "active"
  }
}
```

---

## 38. API routes

Create these API routes.

---

## 39. Dashboard APIs

### 39.1 Summary API

```text
GET /api/dashboard/summary?range=30d&district=All&category=All
```

Returns:

```json
{
  "totalCalculations": 12480,
  "totalCarbonSavedKg": 4820.52,
  "totalVehicleEmissionKg": 2940.18,
  "netGreenImpactKg": 1880.34,
  "activeDistricts": 28,
  "topDistrict": "Jaipur",
  "averageSavedKg": 2.41,
  "averageVehicleEmissionKg": 5.12,
  "electricityCalculationCount": 8460,
  "vehicleCalculationCount": 4020
}
```

### 39.2 Trend API

```text
GET /api/dashboard/trends?range=30d&district=All&category=All
```

Returns:

```json
[
  {
    "date": "2026-08-01",
    "carbonSavedKg": 120.34,
    "vehicleEmissionKg": 88.42,
    "netGreenImpactKg": 31.92
  }
]
```

### 39.3 District API

```text
GET /api/dashboard/districts?range=30d&sort=carbonSaved
```

Returns district performance list.

### 39.4 Category API

```text
GET /api/dashboard/categories?range=30d
```

Returns category-wise records and carbon values.

### 39.5 Recent activity API

```text
GET /api/dashboard/recent-activities?limit=10
```

Returns anonymous activity feed.

---

## 40. Leaderboard APIs

### 40.1 Leaderboard list

```text
GET /api/leaderboard?range=all&district=All&category=All&sort=carbonSaved&limit=50&page=1
```

Returns:

```json
{
  "items": [
    {
      "rank": 1,
      "participantCode": "RCM-JPR-8F2K9",
      "displayName": "Green Citizen",
      "district": "Jaipur",
      "userCategory": "Student",
      "totalCarbonSavedKg": 482.5,
      "totalVehicleEmissionKg": 20.4,
      "netGreenImpactKg": 462.1,
      "ecoScore": 4825,
      "badgeLevel": "Gold Green Contributor",
      "certificateEligible": true
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 300
  }
}
```

### 40.2 Current participant rank

```text
GET /api/leaderboard/me/:participantCode
```

Returns:

```json
{
  "participantCode": "RCM-JPR-8F2K9",
  "overallRank": 18,
  "districtRank": 3,
  "totalCarbonSavedKg": 52.8,
  "ecoScore": 528,
  "badgeLevel": "Gold Green Contributor"
}
```

---

## 41. Certificate APIs

### 41.1 Generate certificate

```text
POST /api/certificates/generate
```

### 41.2 Verify certificate

```text
GET /api/certificates/verify/:certificateId
```

### 41.3 Download certificate

```text
GET /api/certificates/download/:certificateId
```

### 41.4 Participant certificates

```text
GET /api/certificates/participant/:participantCode
```

---

## 42. Update calculation submission API

When user submits a calculation, the backend should also update participant totals.

Example route:

```text
POST /api/calculations
```

Request body for vehicle:

```json
{
  "participantCode": "RCM-JPR-8F2K9",
  "displayName": "Green Citizen",
  "district": "Jaipur",
  "userCategory": "Student",
  "calculationType": "vehicle",
  "distanceKm": 82,
  "vehicleType": "2-wheeler",
  "fuelType": "petrol"
}
```

Request body for electricity:

```json
{
  "participantCode": "RCM-JPR-8F2K9",
  "displayName": "Green Citizen",
  "district": "Jaipur",
  "userCategory": "Student",
  "calculationType": "electricity",
  "monthlyUnits": 300,
  "zeroHours": 5
}
```

Response should include:

```json
{
  "success": true,
  "result": {
    "carbonSavedKg": 1.701,
    "vehicleEmissionKg": 0,
    "netImpactKg": 1.701
  },
  "participantSummary": {
    "participantCode": "RCM-JPR-8F2K9",
    "totalCarbonSavedKg": 52.84,
    "totalVehicleEmissionKg": 12.2,
    "netGreenImpactKg": 40.64,
    "ecoScore": 528,
    "badgeLevel": "Gold Green Contributor",
    "certificateEligible": true
  }
}
```

---

## 43. Frontend folder structure

Use a clean structure.

```text
frontend/src/
  components/
    dashboard/
      DashboardLayout.jsx
      DashboardHeader.jsx
      DashboardTabs.jsx
      KpiCard.jsx
      ChartCard.jsx
      CarbonTrendChart.jsx
      CategoryContributionChart.jsx
      DistrictBarChart.jsx
      RecentActivityFeed.jsx
      ExplanationCard.jsx
      FuelAnalysisPanel.jsx
      ElectricitySavingsPanel.jsx
      DistrictInsightsPanel.jsx
    leaderboard/
      LeaderboardPage.jsx
      LeaderboardPodium.jsx
      LeaderboardTable.jsx
      LeaderboardFilters.jsx
      BadgePill.jsx
      CurrentUserRankCard.jsx
    certificates/
      CertificatePage.jsx
      CertificateModal.jsx
      CertificatePreviewCard.jsx
      CertificateSuccess.jsx
      CertificateVerifyPage.jsx
    shared/
      EmptyState.jsx
      LoadingSkeleton.jsx
      FilterDropdown.jsx
      StatTooltip.jsx
  pages/
    Dashboard.jsx
    FuelDashboard.jsx
    ElectricityDashboard.jsx
    DistrictDashboard.jsx
    Leaderboard.jsx
    Certificates.jsx
  services/
    dashboardApi.js
    leaderboardApi.js
    certificateApi.js
    calculationApi.js
  utils/
    participant.js
    formatters.js
    badge.js
```

---

## 44. Backend folder structure

```text
backend/
  models/
    Calculation.js
    Participant.js
    Certificate.js
  routes/
    dashboardRoutes.js
    leaderboardRoutes.js
    certificateRoutes.js
    calculationRoutes.js
  controllers/
    dashboardController.js
    leaderboardController.js
    certificateController.js
    calculationController.js
  services/
    aggregationService.js
    participantService.js
    leaderboardService.js
    certificatePdfService.js
    qrService.js
    badgeService.js
  utils/
    calculateEmission.js
    generateParticipantCode.js
    generateCertificateId.js
    dateRange.js
    sanitizeInput.js
  public/
    certificates/
```

---

## 45. Participant localStorage utility

Create frontend utility:

```text
frontend/src/utils/participant.js
```

Logic:

```js
export function getOrCreateParticipantCode(district = "GEN") {
  const existing = localStorage.getItem("participantCode");
  if (existing) return existing;

  const random = Math.random().toString(36).substring(2, 7).toUpperCase();
  const districtPrefix = district.substring(0, 3).toUpperCase();
  const code = `RCM-${districtPrefix}-${random}`;
  localStorage.setItem("participantCode", code);
  return code;
}
```

Also store:

```text
displayName
district
userCategory
```

Only if user enters them voluntarily.

---

## 46. Leaderboard badge utility

Create:

```text
frontend/src/utils/badge.js
backend/services/badgeService.js
```

Function:

```js
function getBadgeLevel(totalCarbonSavedKg, isDistrictChampion = false) {
  if (isDistrictChampion) return "District Green Champion";
  if (totalCarbonSavedKg >= 100) return "Platinum Green Champion";
  if (totalCarbonSavedKg >= 50) return "Gold Green Contributor";
  if (totalCarbonSavedKg >= 10) return "Silver Green Contributor";
  if (totalCarbonSavedKg >= 1) return "Bronze Green Contributor";
  return "Green Participant";
}
```

---

## 47. Dashboard chart design details

### 47.1 Chart card style

Each chart should be inside a card.

Card elements:

- Title
- Subtitle
- Small info tooltip
- Chart
- Mini interpretation text

Example:

```text
Title: Carbon Impact Trend
Subtitle: Saved carbon and vehicle emission comparison over selected period.
Tooltip: This chart compares positive saving with fuel-based emission.
```

### 47.2 Chart colors

Use:

```text
Carbon Saved: deep green
Vehicle Emission: amber / rust
Net Impact: dark green
Electricity: soft green
Petrol: yellow-green
Diesel: brown-orange
```

Do not make the UI too colorful. Keep it premium and consistent.

### 47.3 Chart empty state

If no chart data exists:

```text
No data available for the selected filter. Try selecting All Time or another district.
```

---

## 48. Dashboard responsiveness

Make the dashboard responsive.

### Desktop

- 4 KPI cards per row
- Large charts in 2-column layout
- Leaderboard table full width

### Tablet

- 2 KPI cards per row
- Charts stacked or 2-column depending on width

### Mobile

- 1 KPI card per row
- Tabs should become horizontal scroll
- Tables should become cards or horizontally scrollable
- Leaderboard podium should stack vertically

---

## 49. User-friendly wording

Use simple wording, not technical words only.

Instead of:

```text
Aggregated carbon metrics
```

Use:

```text
Total Carbon Saved
```

Instead of:

```text
Vehicular CO₂ equivalent output
```

Use:

```text
Vehicle Emission
```

Instead of:

```text
Temporal trend analytics
```

Use:

```text
Carbon Impact Trend
```

---

## 50. Hindi-friendly support

The UI should support simple Hindi/Hinglish text where useful.

Add small helper texts like:

```text
Carbon Saved: Bijli bachane se bacha hua CO₂
Vehicle Emission: Petrol/Diesel travel se nikla CO₂
```

Optional: Add language toggle later, but not required in this update.

---

## 51. Advanced dashboard insights

Add small auto-generated insight cards based on data.

Examples:

```text
Jaipur is leading this month with 420.8 kg CO₂ saved.
Students contributed 34% of total electricity saving records.
Petrol 2-wheelers are the most commonly calculated vehicle type.
Electricity saving records increased by 18% in the last 30 days.
```

These should be generated from dashboard API data, not hardcoded static messages only.

---

## 52. Dashboard public data protection

Because dashboard is public:

- Do not expose raw MongoDB document IDs unnecessarily.
- Do not expose IP address.
- Do not expose full detailed personal records.
- Do not show exact certificate form names unless already meant for public certificate verification.
- Leaderboard display name should be sanitized.
- Limit recent activity feed to anonymous text.

---

## 53. Aggregation logic examples

Use MongoDB aggregation pipelines for dashboard APIs.

### 53.1 Total summary aggregation

Calculate:

```text
totalCalculations
totalCarbonSavedKg
totalVehicleEmissionKg
netGreenImpactKg
activeDistricts
electricityCalculationCount
vehicleCalculationCount
```

### 53.2 Trend aggregation

Group by day:

```js
{
  $group: {
    _id: {
      $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
    },
    carbonSavedKg: { $sum: "$carbonSavedKg" },
    vehicleEmissionKg: { $sum: "$vehicleEmissionKg" },
    netGreenImpactKg: { $sum: "$netImpactKg" },
    records: { $sum: 1 }
  }
}
```

### 53.3 District aggregation

Group by district:

```js
{
  $group: {
    _id: "$district",
    totalRecords: { $sum: 1 },
    carbonSavedKg: { $sum: "$carbonSavedKg" },
    vehicleEmissionKg: { $sum: "$vehicleEmissionKg" },
    netGreenImpactKg: { $sum: "$netImpactKg" }
  }
}
```

### 53.4 Leaderboard aggregation

Group by participant:

```js
{
  $group: {
    _id: "$participantCode",
    displayName: { $last: "$displayName" },
    district: { $last: "$district" },
    userCategory: { $last: "$userCategory" },
    totalEntries: { $sum: 1 },
    electricityEntries: {
      $sum: { $cond: [{ $eq: ["$calculationType", "electricity"] }, 1, 0] }
    },
    vehicleEntries: {
      $sum: { $cond: [{ $eq: ["$calculationType", "vehicle"] }, 1, 0] }
    },
    totalCarbonSavedKg: { $sum: "$carbonSavedKg" },
    totalVehicleEmissionKg: { $sum: "$vehicleEmissionKg" },
    netGreenImpactKg: { $sum: "$netImpactKg" }
  }
}
```

---

## 54. Certificate PDF generation details

Use either PDFKit or Puppeteer.

### 54.1 Recommended approach

Use Puppeteer if HTML/CSS certificate design is needed.

Flow:

1. Create certificate HTML template.
2. Fill dynamic values.
3. Generate PDF using Puppeteer.
4. Save PDF to backend `public/certificates` folder or cloud storage.
5. Return download route.

### 54.2 Certificate HTML template elements

Include:

- Outer border
- Inner green border
- Header logo placeholder
- Project title
- Certificate title
- Recipient name
- Contribution text
- Performance details
- Badge
- QR code
- Certificate ID
- Date
- Signature placeholder
- Disclaimer

---

## 55. Certificate ID format

Use readable certificate IDs.

Example:

```text
RCM-CERT-2026-JPR-8F2K9
```

Format:

```text
RCM-CERT-[YEAR]-[DISTRICT_PREFIX]-[RANDOM]
```

Ensure uniqueness in database.

---

## 56. Certificate page design

Create certificate page with:

1. Hero card:

```text
Generate Your Green Certificate
```

2. Explanation:

```text
Your certificate is based on your submitted carbon saving contribution.
```

3. Current contribution summary:

```text
Participant Code
Carbon Saved
Eco Score
Badge Level
Certificate Eligibility
```

4. Certificate form
5. Previous generated certificates list
6. Verification explanation

---

## 57. Certificate success screen

After successful certificate generation, show a beautiful success card.

Text:

```text
Congratulations! Your Green Contribution Certificate is ready.
```

Show:

- Certificate ID
- Badge level
- Carbon saved
- Download button
- Verify link
- Share message button

Share message example:

```text
I contributed to carbon saving through Rajasthan Carbon Mitra and received a Green Contribution Certificate. 🌿
```

---

## 58. Certificate verification page UI

Route:

```text
/certificate/verify/:certificateId
```

Design should show:

- Verified badge icon
- Certificate ID
- Name
- Badge
- Carbon saved
- Eco score
- District
- Issue date

If invalid:

```text
This certificate could not be verified.
```

---

## 59. Result page enhancement

After a user calculates a result, enhance the result card.

Show:

```text
Your Result
Carbon Emission / Carbon Saved value
Participant Code
Your current total carbon saved
Your eco score
Your badge
Your leaderboard rank if available
```

Buttons:

```text
View Dashboard
View Leaderboard
Generate Certificate
Calculate Again
```

If the user is not eligible for contribution certificate yet, show:

```text
Submit an electricity saving record to unlock a Green Contribution Certificate.
```

---

## 60. No misleading leaderboard behavior

Important:

Do not make the leaderboard reward high emissions.

Bad example:

```text
Highest vehicle emission = top performer
```

Do not do this.

Good example:

```text
Highest carbon saved = top performer
Lowest average vehicle emission can be shown as a separate insight, not main rank.
```

---

## 61. Dashboard data refresh

Dashboard should refresh data when:

- User changes filter
- User clicks refresh
- New calculation is submitted

Optional:

- Auto-refresh every 60 seconds

Do not make it too heavy.

---

## 62. Loading states

Add good loading states.

Use skeleton cards for:

- KPI cards
- Charts
- Leaderboard table
- Certificate summary

Example loading text:

```text
Loading green impact data...
```

---

## 63. Error states

If API fails, show friendly messages:

```text
Unable to load dashboard data right now. Please try again.
```

For certificate generation:

```text
Certificate could not be generated. Please check your details and try again.
```

---

## 64. Empty states

If no dashboard data exists:

```text
No carbon records yet. Once people start using the calculator, dashboard insights will appear here.
```

For leaderboard:

```text
No contributors yet. Be the first Green Contributor.
```

For certificates:

```text
No certificate generated yet. Complete a valid calculation to generate your certificate.
```

---

## 65. Data formatting

Use consistent number formatting.

### 65.1 Kg values

Display two decimals:

```text
45.28 kg CO₂
```

### 65.2 Large values

Use comma formatting:

```text
12,480
```

### 65.3 Eco score

Whole number:

```text
4,825
```

### 65.4 Dates

Use readable date format:

```text
12 August 2026
```

---

## 66. Dashboard accessibility

Make UI accessible:

- Good color contrast
- Keyboard navigable tabs
- Button labels clear
- Charts have text summaries
- Avoid only color-based meaning
- Provide tooltip explanations

---

## 67. Security requirements

Even without login, apply basic security.

Backend:

- Validate all inputs.
- Sanitize display names.
- Limit name length to 50 characters.
- Limit district and category to allowed values.
- Rate limit calculation submissions.
- Rate limit certificate generation.
- Do not allow script tags in names.
- Store generated PDFs safely.
- Do not allow path traversal for downloads.

Frontend:

- Validate forms before submission.
- Escape displayed user content.
- Do not put unsafe HTML from user input.

---

## 68. Certificate abuse prevention

Because no login exists, add simple controls:

- One certificate per participant per badge level.
- Allow regeneration only if carbon saved increases enough for a higher badge.
- Rate limit certificate generation by participant code.
- Do not allow unlimited certificate downloads with different names for same participant without clear regeneration rules.

Recommended rule:

```text
A participant can generate one certificate per badge level.
```

Example:

- Bronze certificate once
- Silver certificate once
- Gold certificate once
- Platinum certificate once

---

## 69. Dashboard sample content labels

Use these section labels:

```text
Community Impact
Carbon Saved
Vehicle Emission
Net Green Impact
District Participation
Green Contributors
Fuel Analysis
Electricity Savings
Top Performing Districts
Recent Green Activities
Green Leaderboard
Generate Certificate
Verified Certificate
```

---

## 70. Suggested dashboard page structure

```jsx
<DashboardLayout>
  <DashboardHeader />
  <DashboardFilters />
  <KpiGrid />
  <DashboardTabs />

  <OverviewTab>
    <CarbonTrendChart />
    <CategoryContributionChart />
    <DistrictBarChart />
    <RecentActivityFeed />
    <LeaderboardPreview />
    <ExplanationCard />
  </OverviewTab>
</DashboardLayout>
```

---

## 71. Suggested leaderboard page structure

```jsx
<DashboardLayout>
  <PageTitle title="Green Leaderboard" />
  <LeaderboardFilters />
  <CurrentUserRankCard />
  <LeaderboardPodium />
  <LeaderboardTable />
</DashboardLayout>
```

---

## 72. Suggested certificate page structure

```jsx
<DashboardLayout>
  <CertificateHero />
  <ParticipantContributionSummary />
  <CertificateForm />
  <GeneratedCertificatesList />
</DashboardLayout>
```

---

## 73. Leaderboard preview on overview page

On the overview dashboard, show a small leaderboard preview card.

Title:

```text
Top Green Contributors
```

Show top 5 users:

```text
Rank | Name | District | Saved kg | Badge
```

Button:

```text
View Full Leaderboard
```

---

## 74. District champion feature

In leaderboard, calculate the top participant of each district.

Show a special section:

```text
District Green Champions
```

Display cards:

```text
Jaipur Champion
Green Citizen
482.50 kg CO₂ saved
```

This encourages district-level competition.

---

## 75. Certificate badge styling

Use badge colors:

```text
Green Participant: soft green
Bronze: bronze/brown
Silver: grey/silver
Gold: gold
Platinum: deep green + gold
District Champion: royal green
```

Keep colors elegant and not too bright.

---

## 76. Make dashboard understandable through microcopy

Every complex metric should have a short explanation.

Examples:

### Carbon Saved tooltip

```text
This is the estimated CO₂ saved from electricity zero-use hours submitted by users.
```

### Vehicle Emission tooltip

```text
This is the estimated CO₂ emitted from petrol and diesel travel calculations.
```

### Net Green Impact tooltip

```text
Carbon Saved minus Vehicle Emission. Positive value means more carbon was saved than emitted in submitted records.
```

### Eco Score tooltip

```text
Eco Score is a simple point score based mainly on carbon saved and regular participation.
```

---

## 77. Admin is not required

Do not build an admin panel unless specifically asked later.

The current task is:

- Better public dashboard
- Leaderboard tab
- Certificate generation

---

## 78. APIs should be reusable by chatbot

The chatbot should be able to answer questions about dashboard meaning and leaderboard if needed.

Expose safe APIs only.

Do not let chatbot access private certificate records beyond public verification details.

---

## 79. Environment variables

Add backend environment variables:

```env
MONGO_URI=
PORT=5000
CLIENT_URL=http://localhost:5173
CERTIFICATE_BASE_URL=http://localhost:5000
CERTIFICATE_STORAGE_PATH=public/certificates
```

If using Puppeteer:

```env
PUPPETEER_EXECUTABLE_PATH=
```

Optional.

---

## 80. Acceptance criteria

The update is complete only when all these conditions are satisfied:

### Dashboard

- Dashboard is visually advanced and not basic.
- KPI cards are shown with icons and explanations.
- Charts are meaningful and easy to understand.
- Filters work for date range, district, and category.
- Overview, Fuel Analysis, Electricity Savings, District Insights tabs/pages exist.
- Recent anonymous activity feed exists.
- Dashboard is responsive.

### Leaderboard

- Leaderboard tab/page exists.
- Top 3 podium exists.
- Full leaderboard table exists.
- Ranking is based mainly on carbon saved, not high emission.
- Badge system exists.
- Current participant row is highlighted using localStorage participant code.
- District and category filters work.

### Certificate

- Certificate generation page/modal exists.
- Certificate eligibility is checked.
- Certificate PDF is generated and downloadable.
- Certificate has certificate ID.
- Certificate has QR verification link.
- Certificate verification page works.
- Certificate data is saved in MongoDB.
- No fake official seal/signature is added.

### No login

- No login/signup/authentication exists.
- Participant code is generated automatically.
- Optional display name is used only for leaderboard/certificate.

---

## 81. Final instruction to developer

Build this upgrade as a complete, polished, production-style feature set for the existing Rajasthan Carbon Mitra MERN web application.

Focus on:

- Beautiful green UI
- Clean dashboard experience
- Easy-to-understand analytics
- Public leaderboard motivation
- Certificate generation for participation and performance
- Privacy-friendly no-login architecture
- Database-connected real-time insights

The final result should feel like a professional environmental awareness platform for Rajasthan citizens, not just a simple calculator.
