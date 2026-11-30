import axios from 'axios';

export const apiClient = axios.create({
  baseURL: '/api',
  headers: { Accept: 'application/json' },
  timeout: 10000,
});

apiClient.interceptors.request.use((config) => {
  const method = config.method?.toUpperCase() ?? 'GET';
  const address = new URL(apiClient.getUri(config), window.location.origin);
  console.info(`[HTTP] ${method} ${address.origin}${address.pathname}`);
  return config;
});
