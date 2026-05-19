import axiosClient from '../api/axiosClient.js';

const SESSION_KEY = 'carbon_chat_session_id';

export function getOrCreateSessionId() {
  if (typeof window === 'undefined') return 'server';
  let id = window.localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = `cm_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export function clearSession() {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(SESSION_KEY);
  }
}

export function pageContextFromPath(pathname = '') {
  const p = String(pathname || '').toLowerCase();
  if (p.startsWith('/calculator')) {
    return { currentPage: 'calculator', calculatorType: null };
  }
  if (p.startsWith('/dashboard')) {
    return { currentPage: 'dashboard', calculatorType: null };
  }
  if (p.startsWith('/about')) {
    return { currentPage: 'about', calculatorType: null };
  }
  return { currentPage: 'home', calculatorType: null };
}

export async function sendChatMessage({ message, sessionId, pageContext, history }) {
  const { data } = await axiosClient.post('/chatbot/message', {
    message,
    sessionId,
    pageContext,
    history,
  });
  return data;
}
