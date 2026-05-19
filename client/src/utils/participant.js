// Anonymous participant identity stored in localStorage. No login, no PII —
// just a stable per-browser code so the same person's submissions roll up to
// one row on the leaderboard. The server validates the format before trusting.

const STORAGE_KEY = 'rcm.participant';
const CODE_KEY = 'rcm.participantCode'; // legacy single-string fallback

function safeStorage() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

function randomSegment(len = 5) {
  // Crockford-ish alphabet — exclude lookalikes for readability on certificates.
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < len; i++) {
    out += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
  }
  return out;
}

function districtPrefix(district) {
  if (!district || typeof district !== 'string') return 'GEN';
  const cleaned = district.replace(/[^A-Za-z]/g, '').toUpperCase();
  return (cleaned.slice(0, 3) || 'GEN').padEnd(3, 'X');
}

export function generateParticipantCode(district = 'GEN') {
  return `RCM-${districtPrefix(district)}-${randomSegment(5)}`;
}

export function getParticipant() {
  const ls = safeStorage();
  if (!ls) return null;
  try {
    const raw = ls.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // fall through to legacy string-only fallback
  }
  const legacy = ls.getItem(CODE_KEY);
  if (legacy) return { participantCode: legacy };
  return null;
}

export function saveParticipant(patch) {
  const ls = safeStorage();
  if (!ls) return null;
  const current = getParticipant() || {};
  const next = { ...current, ...patch };
  try {
    ls.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage full / disabled — ignore; in-memory return still works
  }
  return next;
}

export function getOrCreateParticipantCode(district) {
  const existing = getParticipant();
  if (existing?.participantCode) return existing.participantCode;
  const code = generateParticipantCode(district);
  saveParticipant({ participantCode: code });
  return code;
}

export function clearParticipant() {
  const ls = safeStorage();
  if (!ls) return;
  ls.removeItem(STORAGE_KEY);
  ls.removeItem(CODE_KEY);
}
