import client from './axiosClient';

function qs(params) {
  const cleaned = Object.fromEntries(
    Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== null && v !== '')
  );
  const s = new URLSearchParams(cleaned).toString();
  return s ? `?${s}` : '';
}

export async function fetchSummary(filters) {
  const { data } = await client.get(`/dashboard/summary${qs(filters)}`);
  return data.data;
}

export async function fetchCharts(filters) {
  const { data } = await client.get(`/dashboard/charts${qs(filters)}`);
  return data.data;
}

export async function fetchRecent(limit = 10) {
  const { data } = await client.get(`/dashboard/recent?limit=${limit}`);
  return data.data;
}
