import client from './axiosClient';

export async function submitCalculation(payload) {
  const { data } = await client.post('/calculations', payload);
  return data;
}
