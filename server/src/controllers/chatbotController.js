const mongoose = require('mongoose');
const ChatMessage = require('../models/ChatMessage');
const { tryLocalCalculation } = require('../utils/carbonFormulaUtils');
const {
  isRelevant,
  isGreeting,
  refusalMessage,
  greetingReply,
} = require('../services/topicGuardService');
const { getChatReply } = require('../services/aiChatService');

const ENABLED = String(process.env.CHATBOT_ENABLED ?? 'true').toLowerCase() !== 'false';
const SAVE_LOGS = String(process.env.CHATBOT_SAVE_LOGS ?? 'true').toLowerCase() !== 'false';
const MAX_LEN = Number(process.env.CHATBOT_MAX_MESSAGE_LENGTH || 800);

function isDbReady() {
  return mongoose.connection.readyState === 1;
}

function suggestedFor(topic, pageContext = {}) {
  const page = pageContext.currentPage || '';
  if (topic === 'fuel') {
    return [
      'Calculate 100 km petrol emission',
      'Why does diesel use 2.68?',
      'How can I reduce fuel emissions?',
    ];
  }
  if (topic === 'electricity') {
    return [
      'Calculate 600 units and 10 zero hours',
      'Give electricity saving tips',
      'What is a zero hour?',
    ];
  }
  if (topic === 'dashboard' || page === 'dashboard') {
    return [
      'What does total carbon emission mean?',
      'Why is diesel emission higher?',
      'Explain the monthly trend',
    ];
  }
  return [
    'How is petrol emission calculated?',
    'How do I calculate electricity savings?',
    'How can I reduce my carbon footprint?',
  ];
}

async function persistLog(doc) {
  if (!SAVE_LOGS || !isDbReady()) return;
  try {
    await ChatMessage.create(doc);
  } catch (err) {
    console.warn('[chatbot] failed to save log:', err.message);
  }
}

async function postMessage(req, res, next) {
  try {
    if (!ENABLED) {
      return res.status(503).json({ success: false, message: 'Chatbot is currently disabled.' });
    }

    const { message, sessionId, pageContext, history } = req.body || {};

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ success: false, message: 'Please send a non-empty message.' });
    }
    const trimmed = message.trim();
    if (trimmed.length > MAX_LEN) {
      return res.status(400).json({
        success: false,
        message: `Please ask a shorter question (max ${MAX_LEN} characters).`,
      });
    }
    if (!sessionId || typeof sessionId !== 'string') {
      return res.status(400).json({ success: false, message: 'sessionId is required.' });
    }

    const safeContext = {
      currentPage: pageContext?.currentPage ? String(pageContext.currentPage).slice(0, 40) : undefined,
      calculatorType: pageContext?.calculatorType ? String(pageContext.calculatorType).slice(0, 40) : undefined,
    };

    // 1) Greetings: short friendly reply, skip AI call.
    if (isGreeting(trimmed)) {
      const reply = greetingReply();
      await persistLog({
        sessionId,
        userMessage: trimmed,
        botReply: reply,
        topic: 'website-guide',
        pageContext: safeContext,
        isRelevant: true,
        source: 'local',
      });
      return res.json({
        success: true,
        reply,
        topic: 'website-guide',
        source: 'local',
        suggestedQuestions: suggestedFor('website-guide', safeContext),
      });
    }

    // 2) Topic guard: reject unrelated messages without burning AI calls.
    if (!isRelevant(trimmed)) {
      const reply = refusalMessage();
      await persistLog({
        sessionId,
        userMessage: trimmed,
        botReply: reply,
        topic: 'out-of-scope',
        pageContext: safeContext,
        isRelevant: false,
        source: 'guard',
      });
      return res.json({
        success: true,
        reply,
        topic: 'out-of-scope',
        source: 'guard',
        suggestedQuestions: suggestedFor('general', safeContext),
      });
    }

    // 3) Try a deterministic local calculation when the message has enough data.
    const local = tryLocalCalculation(trimmed, safeContext);
    if (local) {
      await persistLog({
        sessionId,
        userMessage: trimmed,
        botReply: local.reply,
        topic: local.topic,
        pageContext: safeContext,
        isRelevant: true,
        source: 'local',
      });
      return res.json({
        success: true,
        reply: local.reply,
        topic: local.topic,
        source: 'local',
        suggestedQuestions: suggestedFor(local.topic, safeContext),
      });
    }

    // 4) Otherwise, call the AI service (with rule-based fallback inside).
    const { reply, source } = await getChatReply({
      message: trimmed,
      pageContext: safeContext,
      history: Array.isArray(history) ? history : [],
    });

    const topic = guessTopic(trimmed, safeContext);

    await persistLog({
      sessionId,
      userMessage: trimmed,
      botReply: reply,
      topic,
      pageContext: safeContext,
      isRelevant: true,
      source,
    });

    return res.json({
      success: true,
      reply,
      topic,
      source,
      suggestedQuestions: suggestedFor(topic, safeContext),
    });
  } catch (err) {
    next(err);
  }
}

function guessTopic(text, pageContext = {}) {
  const t = String(text).toLowerCase();
  if (/electric|bijli|kwh|units?\b|zero[\s-]?hours?/.test(t)) return 'electricity';
  if (/petrol|diesel|fuel|car|bike|2[\s-]?wheeler|4[\s-]?wheeler|km|mileage|gaadi/.test(t)) return 'fuel';
  if (/dashboard|chart|kpi|stat|trend/.test(t)) return 'dashboard';
  if (/website|guide|how to|use|form/.test(t)) return 'website-guide';
  if (/carbon|emission|co2|pollut|paryavaran|pradushan|footprint/.test(t)) return 'carbon-awareness';
  if (/tip|reduce|save|bachat/.test(t)) return 'tips';
  if (pageContext.calculatorType === 'electricity') return 'electricity';
  if (pageContext.calculatorType === 'fuel' || pageContext.calculatorType === 'vehicle') return 'fuel';
  return 'general';
}

module.exports = { postMessage };
