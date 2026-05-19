const ALLOWED_KEYWORDS = [
  // English – core
  'carbon', 'emission', 'emissions', 'co2', 'co₂', 'pollution', 'pollutant', 'environment',
  'environmental', 'sustainab', 'sustainability', 'green', 'eco', 'ecology',
  'footprint', 'tree', 'plant', 'plantation',
  // Energy
  'electricity', 'electric', 'unit', 'units', 'kwh', 'energy', 'power', 'bulb', 'appliance',
  'zero hour', 'zero hours', 'saving', 'savings', 'solar',
  // Fuel / transport
  'petrol', 'diesel', 'fuel', 'mileage', 'litre', 'liter',
  'vehicle', 'car', 'bike', 'scooter', 'scooty', 'motorcycle',
  '2 wheeler', '2-wheeler', 'two wheeler', 'two-wheeler', 'twowheeler',
  '4 wheeler', '4-wheeler', 'four wheeler', 'four-wheeler', 'fourwheeler',
  'travel', 'distance', 'km', 'kilometer', 'kilometre', 'commute', 'transport',
  // App / dashboard
  'calculator', 'calculate', 'dashboard', 'chart', 'kpi', 'result', 'submission',
  'rajasthan', 'rspcb', 'pollution control', 'mitra',
  'formula', 'how to', 'help me', 'guide', 'tips', 'reduce',
  // Hindi / Hinglish
  'bijli', 'pradushan', 'paryavaran', 'paryavran', 'bachat', 'urja', 'urjaa',
  'gaadi', 'gaadi', 'parivahan', 'hawa', 'hara', 'paudha', 'paudhe', 'ped',
  'namaste', 'namaskar', 'kaise', 'kya', 'kyon', 'kyu', 'mujhe', 'hume', 'mera',
];

const GREETINGS = /^(hi|hello|hey|namaste|namaskar|hola|hii|hiya|good (morning|afternoon|evening))\b/i;

function isGreeting(message) {
  return GREETINGS.test(String(message || '').trim());
}

function isRelevant(message) {
  const t = String(message || '').toLowerCase();
  if (!t.trim()) return false;
  if (isGreeting(t)) return true;
  return ALLOWED_KEYWORDS.some((kw) => t.includes(kw));
}

function refusalMessage() {
  return (
    "I'm **Green Mitra**, designed to help with carbon emission, fuel and electricity calculation, " +
    "dashboard guidance, and pollution awareness for Rajasthan. Please ask me something related to your " +
    "carbon footprint or this website."
  );
}

function greetingReply() {
  return (
    "Namaste! I'm **Green Mitra** — your carbon assistant for Rajasthan. " +
    "Ask me about fuel emissions, electricity savings, the dashboard, or simple tips to lower your carbon footprint."
  );
}

module.exports = {
  isRelevant,
  isGreeting,
  refusalMessage,
  greetingReply,
  ALLOWED_KEYWORDS,
};
