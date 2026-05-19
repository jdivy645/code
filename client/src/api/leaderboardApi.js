import client from './axiosClient';

function qs(params) {
  const cleaned = Object.fromEntries(
    Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== null && v !== '')
  );
  const s = new URLSearchParams(cleaned).toString();
  return s ? `?${s}` : '';
}

export async function fetchLeaderboard({ district, category, sort, page, limit } = {}) {
  const { data } = await client.get(`/leaderboard${qs({ district, category, sort, page, limit })}`);
  return data.data;
}

export async function fetchMyRank(participantCode) {
  if (!participantCode) return null;
  const { data } = await client.get(`/leaderboard/me/${encodeURIComponent(participantCode)}`);
  return data.data;
}
