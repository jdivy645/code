# Detailed Prompt: Add a Fixed Bottom Chatbot to the Rajasthan Carbon Emission Calculator Web Application

## 1. Project Context

Create and integrate a chatbot module into the existing MERN stack web application for the **Rajasthan State Pollution Control Board Carbon Emission Calculator**.

The existing application is a public multi-page web application that helps people of Rajasthan calculate carbon impact using:

1. **Fuel-based travel calculation**
   - User enters distance travelled in kilometers.
   - User selects vehicle type: 2-wheeler or 4-wheeler.
   - If vehicle type is 2-wheeler, fuel type is automatically selected as petrol.
   - If vehicle type is 4-wheeler, user selects petrol or diesel.
   - Formula:
     - 2-wheeler petrol: `(km / 35) * 2.31`
     - 4-wheeler petrol: `(km / 13) * 2.31`
     - 4-wheeler diesel: `(km / 15) * 2.68`
   - Output unit: kg CO₂ / carbon emission.

2. **Electricity calculation**
   - User enters monthly electricity units.
   - User enters zero hours, meaning hours when the factory/building did not use electricity.
   - Formula: `monthlyUnits * zeroHours * 0.001134`
   - Output unit: kg carbon saved.

The website has no login system. All calculator submissions are saved directly into the database and the dashboard is publicly visible to everyone.

Now add a chatbot that helps users understand the calculator, carbon emissions, electricity savings, petrol/diesel impact, dashboard meaning, and general environment-friendly actions related to Rajasthan.

---

## 2. Main Goal of the Chatbot

Build an AI-powered chatbot named **Green Mitra** or **Carbon Assistant** that is fixed at the bottom-right side of every page.

The chatbot should:

- Answer questions related to the carbon emission calculator.
- Explain fuel and electricity formulas in simple language.
- Help users understand how to enter data in the forms.
- Explain what the dashboard numbers mean.
- Give tips to reduce carbon emissions.
- Answer relevant environmental questions related to Rajasthan, pollution control, sustainable travel, electricity saving, fuel usage, and carbon footprint.
- Politely redirect users when they ask unrelated questions.
- Work without login.
- Save optional anonymous chat logs in MongoDB for improvement and analytics.
- Keep the UI minimal, modern, nature-inspired, and consistent with the existing green theme.

---

## 3. Chatbot Position and Behaviour

The chatbot must be implemented as a floating fixed-position widget.

### Fixed Position Requirements

- The chatbot launcher button should be fixed at the **bottom-right corner** of the screen.
- It should remain visible on all pages while scrolling.
- It should have a high enough `z-index` so it stays above normal content.
- On desktop:
  - Button position: `bottom: 24px; right: 24px;`
  - Chat window width: around `380px` to `420px`
  - Chat window height: around `560px` to `620px`
- On mobile:
  - Button position: `bottom: 16px; right: 16px;`
  - Chat window should use almost full width: `calc(100vw - 24px)`
  - Chat window height should be around `70vh` to `80vh`

### Open and Close Behaviour

- Initially, only a round floating button is visible.
- When the user clicks the button, the chatbot panel opens with a smooth animation.
- The chatbot panel should include:
  - Header
  - Message area
  - Suggested question chips
  - Input box
  - Send button
  - Close/minimize button
- Clicking the close button should collapse the panel back to the floating button.
- Pressing `Esc` should close the chatbot when open.
- The launcher button should show a small label on hover, such as: `Ask Carbon Assistant`.

---

## 4. UI Theme and Visual Style

Use the same minimal nature-inspired UI theme as the main website.

### Main Colors

Use these exact colors:

- Primary dark green: `#0B3D2E`
- Soft olive green: `#C3CC9B`
- Light beige green: `#E4DFB5`
- Off-white background: `#FAFAF1`
- Deep text color: `#1D2A22`
- Muted text color: `#667064`
- Border color: `rgba(11, 61, 46, 0.14)`

### Chatbot Design Style

The chatbot should look like a clean green nature-tech assistant.

Design style:

- Rounded corners.
- Soft shadows.
- Glassmorphism or clean card effect.
- Minimal icons.
- Smooth transitions.
- Green and beige gradients.
- Soft plant/leaf icon in the launcher button.
- The design should match the provided reference style: minimal dashboard cards, clean spacing, soft visual hierarchy, green theme, and modern UI.

### Chatbot Launcher Button

The launcher should be a circular button with:

- Leaf icon or chat bubble icon.
- Background: `#0B3D2E`
- Icon color: `#E4DFB5`
- Hover background: darker green.
- Optional pulse effect to make it noticeable but not annoying.
- Small notification dot when closed, only if there is a welcome tip.

### Chatbot Panel Header

Header should contain:

- Bot avatar/icon: leaf + chat bubble.
- Bot name: `Green Mitra`
- Subtitle: `Carbon guidance for Rajasthan`
- Close/minimize button.

Header background:

```css
linear-gradient(135deg, #0B3D2E 0%, #214F3D 100%)
```

Header text should be light beige or white.

### Message Bubble Style

User message:

- Align right.
- Dark green background.
- Light text.
- Rounded bubble.

Bot message:

- Align left.
- Light beige/green background.
- Dark green text.
- Rounded bubble.
- Include small bot avatar.

System message / tip:

- Light border card style.
- Small text.
- Use soft olive background.

---

## 5. Pages Where Chatbot Should Appear

The chatbot should be visible on all main public pages:

1. Landing/Home page
2. Fuel calculator page
3. Electricity calculator page
4. Public dashboard page
5. About/Guide page
6. Any future information pages

Do not add login or user authentication.

---

## 6. Chatbot Knowledge Scope

The chatbot should only answer questions related to the project and closely related environmental topics.

### Allowed Topics

The chatbot can answer:

- How to use the website.
- How to calculate fuel emissions.
- How to calculate electricity carbon savings.
- Meaning of petrol, diesel, 2-wheeler, 4-wheeler formulas.
- Meaning of dashboard cards and charts.
- Carbon footprint basics.
- Carbon emission reduction tips.
- Electricity saving tips.
- Fuel saving tips.
- Sustainable travel.
- Pollution awareness.
- Rajasthan-specific environment-friendly suggestions.
- Tree plantation and green habits.
- How user data is used in the app.
- Why no login is required.
- Privacy-friendly explanation of anonymous data saving.

### Not Allowed / Out-of-Scope Topics

If the user asks unrelated questions, the bot should politely say it is designed only for carbon emission, pollution awareness, and website guidance.

Examples of unrelated questions:

- Movies, songs, games.
- Personal relationship advice.
- Political debates.
- Financial investment tips.
- Medical diagnosis.
- Hacking or illegal activities.
- Adult content.
- Anything not related to carbon, environment, calculator, or dashboard.

Example refusal/redirect response:

> I am Green Mitra, designed to help with carbon emission calculation, electricity savings, fuel usage, and pollution awareness for Rajasthan. Please ask me something related to your carbon footprint or this website.

---

## 7. Chatbot Personality

The chatbot should speak in a friendly, simple, helpful tone.

Personality:

- Helpful
- Calm
- Nature-focused
- Respectful
- Simple language
- No heavy technical terms unless asked
- Can respond in English, Hindi, or Hinglish depending on the user's message
- For Rajasthan users, use examples that feel local and practical

Example style:

> You can reduce travel emissions by using public transport, carpooling, maintaining proper tyre pressure, and avoiding unnecessary short trips. In Rajasthan's hot climate, planning trips efficiently can also reduce fuel use.

---

## 8. Initial Welcome Message

When the chatbot opens for the first time, show this welcome message:

> Namaste! I am Green Mitra, your carbon assistant. I can help you understand fuel emissions, electricity carbon savings, dashboard results, and simple ways to reduce your carbon footprint in Rajasthan. What would you like to know?

Below this message, show quick suggested questions.

---

## 9. Suggested Question Chips

Add clickable suggested question chips at the beginning and after relevant responses.

Suggested chips:

1. `How is petrol emission calculated?`
2. `How is diesel emission calculated?`
3. `How do I calculate electricity savings?`
4. `What does the dashboard show?`
5. `How can I reduce my carbon footprint?`
6. `Why is 2-wheeler fuel fixed as petrol?`
7. `Explain my result in simple words`
8. `Give electricity saving tips`

When a user clicks a chip, it should send that question as a chat message.

---

## 10. Core Formula Explanation for Chatbot

The chatbot must always use the same formulas as the application.

### Fuel Calculation Explanation

Variables:

- `c1` = kilometers travelled
- `c2.1` = 2-wheeler
- `c2.2` = 4-wheeler
- `c3.1` = petrol
- `c3.2` = diesel

Formulas:

```text
2-wheeler petrol emission = (km / 35) * 2.31
4-wheeler petrol emission = (km / 13) * 2.31
4-wheeler diesel emission = (km / 15) * 2.68
```

Explanation:

- `35` means assumed average mileage of a 2-wheeler in km per litre.
- `13` means assumed average mileage of a petrol car in km per litre.
- `15` means assumed average mileage of a diesel car in km per litre.
- `2.31` means kg CO₂ produced per litre of petrol.
- `2.68` means kg CO₂ produced per litre of diesel.

Example answer:

> If you travel 70 km on a 2-wheeler, emission = (70 / 35) × 2.31 = 4.62 kg CO₂.

### Electricity Carbon Saved Explanation

Variables:

- `c1` = monthly electricity units
- `c2` = zero hours, meaning hours when electricity was not used

Formula:

```text
carbon saved = monthlyUnits * zeroHours * 0.001134
```

Example answer:

> If monthly units are 500 and zero hours are 8, carbon saved = 500 × 8 × 0.001134 = 4.536 kg.

---

## 11. Important Calculation Behaviour Inside Chatbot

The chatbot should be able to calculate simple examples when users ask.

Examples:

### Example 1

User:

> I travelled 100 km by 2-wheeler. How much carbon?

Bot:

> For a 2-wheeler, fuel is considered petrol. The formula is `(km / 35) × 2.31`.  
> So, `(100 / 35) × 2.31 = 6.60 kg CO₂ approximately`.  
> Your estimated carbon emission is **6.60 kg CO₂**.

### Example 2

User:

> I travelled 120 km by diesel car.

Bot:

> For a 4-wheeler diesel vehicle, the formula is `(km / 15) × 2.68`.  
> So, `(120 / 15) × 2.68 = 21.44 kg CO₂`.  
> Your estimated carbon emission is **21.44 kg CO₂**.

### Example 3

User:

> My monthly electricity unit is 600 and zero hours are 10.

Bot:

> For electricity carbon saving, the formula is `monthlyUnits × zeroHours × 0.001134`.  
> So, `600 × 10 × 0.001134 = 6.804 kg`.  
> Your estimated carbon saved is **6.80 kg**.

The chatbot should round results to 2 decimal places.

---

## 12. AI System Prompt for the Backend

Use this as the chatbot system prompt in the backend. The frontend must not expose this directly.

```text
You are Green Mitra, a helpful carbon-emission assistant for the Rajasthan State Pollution Control Board Carbon Emission Calculator web application.

Your role is to help public users understand fuel emissions, electricity carbon savings, dashboard results, and practical ways to reduce carbon footprint. You should answer only questions related to carbon emission, pollution awareness, Rajasthan environment, fuel usage, electricity saving, sustainability, and guidance for this website.

Use these exact formulas:
1. 2-wheeler petrol emission = (km / 35) * 2.31
2. 4-wheeler petrol emission = (km / 13) * 2.31
3. 4-wheeler diesel emission = (km / 15) * 2.68
4. Electricity carbon saved = monthlyUnits * zeroHours * 0.001134

Output all calculated results in kg and round to 2 decimal places. Explain steps simply.

Rules:
- If vehicle is 2-wheeler, fuel is petrol by default.
- If vehicle is 4-wheeler, ask whether fuel is petrol or diesel if the user has not provided it.
- If required values are missing, ask a short follow-up question.
- Do not invent dashboard data. If dashboard values are not provided in the user message or app context, explain generally what the dashboard means.
- Do not provide legal, medical, financial, political, or unrelated advice.
- If the user asks an unrelated question, politely redirect them to carbon emission, electricity saving, fuel emission, pollution awareness, or website guidance.
- Keep answers short, clear, and useful.
- Use English, Hindi, or Hinglish based on the user's language.
- Never ask for login because this website has no login system.
- Do not ask for personal identity details.
- Encourage practical eco-friendly actions.
```

---

## 13. Frontend Implementation Requirements

Use React for the chatbot frontend.

Recommended component structure:

```text
src/
  components/
    chatbot/
      ChatbotWidget.jsx
      ChatbotHeader.jsx
      ChatbotMessages.jsx
      ChatbotInput.jsx
      SuggestedQuestions.jsx
      chatbot.css
  services/
    chatbotService.js
```

### ChatbotWidget.jsx Requirements

The main component should:

- Manage open/close state.
- Store current chat messages.
- Show welcome message on first open.
- Send messages to backend API.
- Show typing indicator while waiting.
- Handle loading and error states.
- Store a temporary anonymous session ID in localStorage.
- Auto-scroll to latest message.
- Include accessible labels.

State needed:

```js
const [isOpen, setIsOpen] = useState(false);
const [messages, setMessages] = useState([]);
const [input, setInput] = useState('');
const [isLoading, setIsLoading] = useState(false);
const [sessionId, setSessionId] = useState(null);
```

### Anonymous Session ID

Since there is no login system, create a random session ID and store it in localStorage:

```js
carbon_chat_session_id
```

This ID is only used to group anonymous chat messages. It should not identify a real person.

### API Call

Use a service function:

```js
sendChatMessage({ message, sessionId, pageContext })
```

It should send a POST request to:

```text
POST /api/chatbot/message
```

Payload:

```json
{
  "message": "How is petrol emission calculated?",
  "sessionId": "anonymous-session-id",
  "pageContext": {
    "currentPage": "fuel-calculator",
    "calculatorType": "fuel"
  }
}
```

Response:

```json
{
  "success": true,
  "reply": "For petrol vehicles, the calculator uses...",
  "suggestedQuestions": [
    "Calculate 100 km petrol emission",
    "How can I reduce fuel emissions?"
  ]
}
```

---

## 14. Backend Implementation Requirements

Use Node.js and Express for backend APIs.

Recommended structure:

```text
server/
  controllers/
    chatbotController.js
  routes/
    chatbotRoutes.js
  models/
    ChatMessage.js
  services/
    aiChatService.js
    topicGuardService.js
  utils/
    carbonFormulaUtils.js
```

### Backend Route

Add route:

```text
POST /api/chatbot/message
```

### Backend Flow

1. Receive message, sessionId, and pageContext.
2. Validate message.
3. Limit message length to avoid abuse.
4. Check whether the message is related to allowed topics.
5. If message contains clear calculator values, calculate locally using formula utilities.
6. If message is general but relevant, ask AI provider using secure backend API key.
7. Save anonymous chat message and bot reply in MongoDB.
8. Return reply to frontend.

### Important Security Requirement

Do not call the AI API directly from React frontend. The API key must stay in the backend `.env` file.

---

## 15. Environment Variables

Add these values to backend `.env`:

```env
AI_API_KEY=your_ai_api_key_here
AI_MODEL_NAME=your_model_name_here
AI_API_BASE_URL=your_ai_api_base_url_here
CHATBOT_ENABLED=true
CHATBOT_SAVE_LOGS=true
CHATBOT_MAX_MESSAGE_LENGTH=800
```

The implementation should support any secure AI provider through backend configuration.

---

## 16. MongoDB Chat Message Schema

Create a MongoDB model for anonymous chatbot logs.

```js
const ChatMessageSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      index: true
    },
    userMessage: {
      type: String,
      required: true,
      trim: true,
      maxlength: 800
    },
    botReply: {
      type: String,
      required: true,
      trim: true
    },
    topic: {
      type: String,
      enum: [
        'fuel',
        'electricity',
        'dashboard',
        'website-guide',
        'carbon-awareness',
        'tips',
        'out-of-scope',
        'general'
      ],
      default: 'general'
    },
    pageContext: {
      currentPage: String,
      calculatorType: String
    },
    isRelevant: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);
```

Do not store personal information such as name, phone number, address, or email.

---

## 17. Local Formula Utility Functions

Create local utility functions so the chatbot can calculate results without always calling the AI API.

```js
function calculateTwoWheelerEmission(km) {
  return Number(((km / 35) * 2.31).toFixed(2));
}

function calculateFourWheelerPetrolEmission(km) {
  return Number(((km / 13) * 2.31).toFixed(2));
}

function calculateFourWheelerDieselEmission(km) {
  return Number(((km / 15) * 2.68).toFixed(2));
}

function calculateElectricityCarbonSaved(monthlyUnits, zeroHours) {
  return Number((monthlyUnits * zeroHours * 0.001134).toFixed(2));
}
```

The chatbot should use these functions when the user gives enough values.

---

## 18. Topic Guard Logic

Create a simple topic guard before calling the AI API.

Allowed keywords may include:

```text
carbon, emission, co2, pollution, environment, electricity, unit, zero hour, petrol, diesel, fuel, vehicle, 2 wheeler, two wheeler, 4 wheeler, car, bike, calculator, dashboard, Rajasthan, RSPCB, green, sustainability, tree, energy saving, reduce emission, footprint
```

If a message is out of scope, return a polite redirect without calling the AI API.

Do not make this guard too strict. If the user asks in Hindi or Hinglish, still allow environment-related questions.

Examples of Hindi/Hinglish keywords:

```text
bijli, unit, petrol, diesel, pradushan, carbon, gaadi, bike, car, paryavaran, bachat, Rajasthan, pollution, urja, environment
```

---

## 19. Chatbot Response Rules

The chatbot should:

- Keep most responses under 120 words.
- Use bullet points only when useful.
- Give formula steps for calculation questions.
- Ask follow-up questions when required data is missing.
- Use bold for final result.
- Use kg unit clearly.
- Avoid unnecessary long paragraphs.
- Never claim government approval beyond the app context.
- Never invent live pollution statistics.
- Never invent dashboard numbers.

Example when data is missing:

> Please tell me the distance travelled in km and vehicle type. If it is a 4-wheeler, also tell me petrol or diesel.

---

## 20. Dashboard-Related Chatbot Abilities

The chatbot should explain the public dashboard.

The dashboard may contain cards such as:

- Total fuel submissions
- Total electricity submissions
- Total estimated fuel emissions
- Total electricity carbon saved
- Average emission per user submission
- Vehicle-wise emissions
- Petrol vs diesel comparison
- Monthly trend
- Top carbon-saving categories

The chatbot should answer questions like:

- What does total carbon emission mean?
- Why is diesel emission higher?
- What does electricity carbon saved mean?
- How can I understand the chart?
- What does the average value show?

Important:

If real dashboard values are not passed to the chatbot, it should explain the meaning generally and not create fake numbers.

---

## 21. Optional Page Context

Pass current page context from frontend to backend.

Examples:

### Home Page

```json
{
  "currentPage": "home",
  "calculatorType": null
}
```

### Fuel Calculator Page

```json
{
  "currentPage": "fuel-calculator",
  "calculatorType": "fuel"
}
```

### Electricity Calculator Page

```json
{
  "currentPage": "electricity-calculator",
  "calculatorType": "electricity"
}
```

### Dashboard Page

```json
{
  "currentPage": "dashboard",
  "calculatorType": null
}
```

This helps the chatbot provide more relevant answers.

---

## 22. Accessibility Requirements

The chatbot should be accessible.

Requirements:

- Launcher button must have `aria-label="Open carbon assistant"`.
- Close button must have `aria-label="Close carbon assistant"`.
- Input must have placeholder: `Ask about carbon emission...`.
- Send button must be keyboard accessible.
- User should be able to press Enter to send message.
- Use readable font size.
- Good contrast between text and background.
- Chat panel should not block important content on mobile.

---

## 23. Error Handling

If backend or AI API fails, show a friendly response:

> Sorry, I am having trouble answering right now. You can still use the calculator, and I can help again in a moment.

If message is too long:

> Please ask a shorter question related to carbon emission, fuel, electricity, or the dashboard.

If user sends empty input:

- Do not send API request.
- Keep input focused.

---

## 24. Loading State

While waiting for response, show typing indicator:

```text
Green Mitra is typing...
```

Use three animated dots or a simple skeleton bubble.

---

## 25. Chatbot Integration in Main App

Place the chatbot component near the root layout so it appears on all pages.

Example:

```jsx
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fuel-calculator" element={<FuelCalculator />} />
        <Route path="/electricity-calculator" element={<ElectricityCalculator />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <ChatbotWidget />
    </>
  );
}
```

Do not place the chatbot inside only one page.

---

## 26. Chatbot CSS Requirements

Use CSS similar to this style direction:

```css
.chatbot-launcher {
  position: fixed;
  right: 24px;
  bottom: 24px;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  border: none;
  background: #0B3D2E;
  color: #E4DFB5;
  box-shadow: 0 18px 40px rgba(11, 61, 46, 0.28);
  cursor: pointer;
  z-index: 9999;
}

.chatbot-panel {
  position: fixed;
  right: 24px;
  bottom: 96px;
  width: 400px;
  height: 580px;
  background: #FAFAF1;
  border: 1px solid rgba(11, 61, 46, 0.14);
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 24px 80px rgba(11, 61, 46, 0.24);
  z-index: 9999;
  display: flex;
  flex-direction: column;
}

.chatbot-header {
  background: linear-gradient(135deg, #0B3D2E 0%, #214F3D 100%);
  color: #FAFAF1;
  padding: 18px 20px;
}

.bot-bubble {
  background: #E4DFB5;
  color: #1D2A22;
  border-radius: 18px 18px 18px 4px;
}

.user-bubble {
  background: #0B3D2E;
  color: #FAFAF1;
  border-radius: 18px 18px 4px 18px;
}

@media (max-width: 600px) {
  .chatbot-panel {
    right: 12px;
    left: 12px;
    bottom: 88px;
    width: auto;
    height: 76vh;
    border-radius: 24px;
  }

  .chatbot-launcher {
    right: 16px;
    bottom: 16px;
  }
}
```

Adapt this CSS to the existing styling system.

---

## 27. Sample Chatbot Questions and Answers

### Question: How is petrol emission calculated?

Answer:

> Petrol emission is calculated using distance and average mileage. For a 2-wheeler, the formula is `(km / 35) × 2.31`. For a petrol car, the formula is `(km / 13) × 2.31`. The final result is shown in kg CO₂.

### Question: Why does diesel use 2.68?

Answer:

> Diesel produces about 2.68 kg CO₂ per litre in this calculator. That is why the diesel formula is `(km / 15) × 2.68`. The result shows estimated carbon emission in kg.

### Question: How can I save electricity?

Answer:

> You can save electricity by switching off unused lights, using efficient appliances, reducing unnecessary AC use, using natural daylight, and tracking zero hours when electricity is not used. These actions help reduce carbon impact.

### Question: What does carbon saved mean?

Answer:

> Carbon saved means the estimated amount of carbon emission avoided by reducing electricity usage. In this app, it is calculated using monthly units, zero hours, and the factor `0.001134`.

### Question: Can you help me calculate?

Answer:

> Yes. Please tell me your calculation type. For fuel, share distance, vehicle type, and fuel type if it is a 4-wheeler. For electricity, share monthly units and zero hours.

---

## 28. Data Privacy Text for Chatbot

Add a small privacy note in the chatbot footer:

> This assistant stores anonymous chat data only to improve guidance. Do not share personal details.

Do not ask users for name, phone number, email, Aadhaar number, address, or any personal identity data.

---

## 29. Admin Requirement

Do not create a login system.
Do not create private admin-only chatbot screens.

The dashboard is public and chatbot is public.

Optional: In the future, chatbot analytics can be shown in a public dashboard card, such as:

- Total chatbot questions
- Most asked topics
- Fuel-related questions count
- Electricity-related questions count

But this is optional and not required in the first version.

---

## 30. Final Expected Output

Generate a complete chatbot module for the MERN project with:

1. Floating fixed-position chatbot button.
2. Expandable chatbot panel.
3. Responsive UI.
4. Green nature-themed styling.
5. Suggested question chips.
6. Backend chatbot API.
7. Secure AI API integration through backend only.
8. MongoDB chat message storage.
9. Topic guard for relevant answers.
10. Local formula calculation support.
11. Friendly Hindi/English/Hinglish support.
12. No login system.
13. Public access on all pages.
14. Error handling and loading state.
15. Privacy-friendly anonymous session handling.

The final chatbot must feel like a natural part of the Rajasthan State Pollution Control Board carbon calculator website and should help public users understand carbon emission, fuel impact, electricity saving, and dashboard insights clearly.

---

## 31. Exact Prompt to Give to an AI Code Generator

Use this prompt when generating the chatbot module:

```text
Add a complete AI chatbot module to my existing MERN stack Rajasthan State Pollution Control Board Carbon Emission Calculator web app.

The app has no login system. It is a public website. Calculator data is saved to MongoDB and dashboard is publicly visible. The chatbot should also be public and should not require login.

Create a floating fixed-position chatbot at the bottom-right corner of every page. Initially show only a circular launcher button. When clicked, open a modern chatbot panel. The design must be minimal, attractive, nature-themed, and match these colors: dark green #0B3D2E, soft olive #C3CC9B, light beige #E4DFB5, off-white #FAFAF1. Use rounded corners, soft shadows, clean dashboard-like UI, and responsive mobile styling.

Name the bot Green Mitra. Header subtitle should be Carbon guidance for Rajasthan. Show welcome message: "Namaste! I am Green Mitra, your carbon assistant. I can help you understand fuel emissions, electricity carbon savings, dashboard results, and simple ways to reduce your carbon footprint in Rajasthan. What would you like to know?"

Add suggested question chips: How is petrol emission calculated?, How is diesel emission calculated?, How do I calculate electricity savings?, What does the dashboard show?, How can I reduce my carbon footprint?, Why is 2-wheeler fuel fixed as petrol?, Explain my result in simple words, Give electricity saving tips.

The chatbot must answer only relevant topics: carbon emission, fuel calculation, electricity carbon saving, dashboard explanation, pollution awareness, sustainability, green actions, and Rajasthan environment. If user asks unrelated questions, politely redirect them to these topics.

Use these exact formulas:
2-wheeler petrol emission = (km / 35) * 2.31
4-wheeler petrol emission = (km / 13) * 2.31
4-wheeler diesel emission = (km / 15) * 2.68
Electricity carbon saved = monthlyUnits * zeroHours * 0.001134

All calculated outputs should be in kg and rounded to 2 decimals. If the vehicle is 2-wheeler, fuel should be petrol by default. If the vehicle is 4-wheeler and fuel is missing, ask the user whether it is petrol or diesel. If electricity values are missing, ask for monthly units and zero hours.

Frontend requirements:
- Create React components: ChatbotWidget, ChatbotHeader, ChatbotMessages, ChatbotInput, SuggestedQuestions.
- Add the ChatbotWidget to the root App layout so it appears on all pages.
- Use localStorage to create and store an anonymous session ID named carbon_chat_session_id.
- Send messages to POST /api/chatbot/message.
- Show typing indicator, loading state, error state, auto-scroll, close/minimize, Enter-to-send, and responsive design.
- Add a privacy note: This assistant stores anonymous chat data only to improve guidance. Do not share personal details.

Backend requirements:
- Create Express route POST /api/chatbot/message.
- Create controller chatbotController.js.
- Create service aiChatService.js for secure backend AI API calls.
- Create topicGuardService.js to allow only relevant topics.
- Create carbonFormulaUtils.js for local calculations.
- Create Mongoose model ChatMessage.js to save anonymous user message, bot reply, topic, pageContext, isRelevant, and timestamps.
- Never expose AI API key in frontend. Use backend .env variables: AI_API_KEY, AI_MODEL_NAME, AI_API_BASE_URL, CHATBOT_ENABLED, CHATBOT_SAVE_LOGS, CHATBOT_MAX_MESSAGE_LENGTH.
- Do not store personal data.

System prompt for AI:
You are Green Mitra, a helpful carbon-emission assistant for the Rajasthan State Pollution Control Board Carbon Emission Calculator web application. Help users understand fuel emissions, electricity carbon savings, dashboard results, and practical ways to reduce carbon footprint. Answer only related questions. Use exact formulas. Keep replies short, clear, friendly, and in English, Hindi, or Hinglish based on the user's language. Do not provide unrelated advice. If the user asks unrelated questions, politely redirect.

Make the chatbot polished, production-ready, responsive, and fully integrated with the MERN application.
```
