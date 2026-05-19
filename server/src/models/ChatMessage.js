const mongoose = require('mongoose');

const TOPICS = [
  'fuel',
  'electricity',
  'dashboard',
  'website-guide',
  'carbon-awareness',
  'tips',
  'out-of-scope',
  'general',
];

const chatMessageSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      trim: true,
      index: true,
      maxlength: 80,
    },
    userMessage: {
      type: String,
      required: true,
      trim: true,
      maxlength: 800,
    },
    botReply: {
      type: String,
      required: true,
      trim: true,
    },
    topic: {
      type: String,
      enum: TOPICS,
      default: 'general',
    },
    pageContext: {
      currentPage: { type: String, trim: true },
      calculatorType: { type: String, trim: true },
    },
    isRelevant: {
      type: Boolean,
      default: true,
    },
    source: {
      type: String,
      enum: ['ai', 'local', 'guard'],
      default: 'local',
    },
  },
  { timestamps: true }
);

chatMessageSchema.index({ createdAt: -1 });

module.exports = mongoose.model('ChatMessage', chatMessageSchema);
module.exports.TOPICS = TOPICS;
