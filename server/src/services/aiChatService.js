const SYSTEM_PROMPT = `You are Green Mitra, a helpful carbon-emission assistant for the Rajasthan State Pollution Control Board Carbon Emission Calculator web application.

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
- Keep answers short, clear, and useful (under 120 words).
- Use English, Hindi, or Hinglish based on the user's language.
- Never ask for login because this website has no login system.
- Do not ask for personal identity details.
- Encourage practical eco-friendly actions.`;

const FALLBACK_ANSWERS = [
  {
    match: /(petrol).*(emiss|formula|calcul)/i,
    reply:
      "Petrol emission uses distance and average mileage.\n" +
      "• **2-wheeler petrol** → `(km / 35) × 2.31`\n" +
      "• **4-wheeler petrol** → `(km / 13) × 2.31`\n" +
      "Result is in **kg CO₂**. Tell me your km and vehicle type for a quick estimate.",
  },
  {
    match: /(diesel).*(emiss|formula|calcul|2\.68|why)/i,
    reply:
      "Diesel produces about **2.68 kg CO₂ per litre** in this calculator.\n" +
      "4-wheeler diesel formula: `(km / 15) × 2.68`. Share your km and I'll compute it.",
  },
  {
    match: /(electric|bijli).*(sav|formula|calcul|unit|zero)/i,
    reply:
      "Electricity carbon saved = `monthlyUnits × zeroHours × 0.001134` (kg).\n" +
      "Tell me your monthly units and zero-use hours, and I'll calculate it for you.",
  },
  {
    match: /(why).*(2[\s-]?wheeler|two[\s-]?wheeler).*(petrol)|(petrol).*(default).*(2|two)/i,
    reply:
      "Almost all 2-wheelers in India run on petrol, so this calculator fixes the fuel as **petrol** for 2-wheelers. " +
      "You only need to enter the km travelled.",
  },
  {
    match: /(dashboard|chart|kpi|stat)/i,
    reply:
      "The public dashboard shows anonymous totals: total submissions, total vehicle emissions (kg), " +
      "total electricity carbon saved (kg), monthly trend, and category/fuel/district breakdowns. " +
      "No personal details are stored — only the kg values and the calculator type.",
  },
  {
    match: /(reduce|less|kam karo|footprint|tip).*(carbon|emission|fuel|electric|bijli)?/i,
    reply:
      "Simple ways to cut your footprint:\n" +
      "• Prefer carpool, cycle, or public transport for short trips\n" +
      "• Keep tyre pressure correct & service your vehicle\n" +
      "• Switch off lights/fans/AC when not needed\n" +
      "• Use 5-star rated appliances and natural daylight\n" +
      "• Plant a sapling — 1 tree absorbs ~21 kg CO₂/yr.",
  },
  {
    match: /(electricity|bijli).*(tip|sav)/i,
    reply:
      "Electricity-saving tips:\n" +
      "• Unplug chargers and idle electronics\n" +
      "• Set AC to 24-26°C\n" +
      "• Switch to LED bulbs and BEE 5-star appliances\n" +
      "• Use natural light during Rajasthan's bright days\n" +
      "• Track your monthly units and **zero-use hours** in this calculator.",
  },
  {
    match: /(privacy|login|data|anonym)/i,
    reply:
      "This website has **no login**. Your calculation is stored anonymously — only the result (kg), " +
      "calculator type, optional district and category. No name, phone, email or address is collected.",
  },
  {
    match: /(rajasthan|jaipur|jodhpur|udaipur|kota|bikaner)/i,
    reply:
      "Rajasthan is a leader in renewable energy — the Bhadla Solar Park in Jodhpur is one of the world's " +
      "largest. Combining solar power, mindful driving and energy savings can make a big dent in our state's footprint.",
  },
  {
    match: /(explain|simple|result|kg).*(my|mera)/i,
    reply:
      "Your result is in **kilograms of CO₂**. For example, **10 kg CO₂** is roughly what one mature tree absorbs " +
      "in two weeks. Lower numbers = lighter footprint. Compare against your last estimate to see your progress.",
  },
];

function ruleBasedReply(message) {
  const text = String(message || '');
  for (const rule of FALLBACK_ANSWERS) {
    if (rule.match.test(text)) return rule.reply;
  }
  return (
    "I can help with the calculator, formulas, dashboard, and eco-friendly tips for Rajasthan.\n" +
    "Try asking: *How is petrol emission calculated?* or share your km and vehicle type, " +
    "or your monthly units and zero-use hours for an instant estimate."
  );
}

async function callOpenAICompatible({ message, pageContext, history }) {
  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) return null;

  const baseUrl = (process.env.AI_API_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
  const model = process.env.AI_MODEL_NAME || 'gpt-4o-mini';

  const ctx = pageContext
    ? `\n\nApp page context: ${JSON.stringify(pageContext)}`
    : '';

  const messages = [
    { role: 'system', content: SYSTEM_PROMPT + ctx },
    ...(Array.isArray(history) ? history.slice(-6) : []),
    { role: 'user', content: String(message) },
  ];

  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.5,
        max_tokens: 350,
      }),
    });

    if (!res.ok) {
      console.warn('[aiChatService] AI HTTP error', res.status);
      return null;
    }
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    return text || null;
  } catch (err) {
    console.warn('[aiChatService] AI call failed:', err.message);
    return null;
  }
}

/**
 * Get a reply for a user message. Falls back to a rule-based answer if the AI
 * provider isn't configured or fails.
 */
async function getChatReply({ message, pageContext, history }) {
  const aiReply = await callOpenAICompatible({ message, pageContext, history });
  if (aiReply) {
    return { reply: aiReply, source: 'ai' };
  }
  return { reply: ruleBasedReply(message), source: 'local' };
}

module.exports = {
  getChatReply,
  ruleBasedReply,
  SYSTEM_PROMPT,
};
