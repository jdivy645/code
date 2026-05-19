import client from './axiosClient';

export async function generateCertificate({ participantCode, displayName } = {}) {
  const { data } = await client.post('/certificates/generate', {
    participantCode,
    displayName: displayName || null,
  });
  return data.data;
}

export async function verifyCertificate(certificateId) {
  if (!certificateId) return null;
  const { data } = await client.get(
    `/certificates/verify/${encodeURIComponent(certificateId)}`
  );
  return data.data;
}

export async function listMyCertificates(participantCode) {
  if (!participantCode) return [];
  const { data } = await client.get(
    `/certificates/participant/${encodeURIComponent(participantCode)}`
  );
  return data.data || [];
}

// Build the download URL — the browser handles streaming/saving the PDF.
// Mirrors the axiosClient baseURL resolution so dev hits :5000 and prod hits /api.
export function getCertificateDownloadUrl(certificateId) {
  if (!certificateId) return null;
  const baseURL =
    import.meta.env.VITE_API_BASE_URL ||
    (import.meta.env.PROD ? '/api' : 'http://localhost:5000/api');
  return `${baseURL}/certificates/download/${encodeURIComponent(certificateId)}`;
}
