export function logApiError(error) {
  const status = error.response?.status;
  const message = error.response?.data?.message || error.message;
  const url = error.config?.url;

  console.error('❌ [API Error]', {
    url,
    status,
    message,
    timestamp: new Date().toISOString(),
  });
}
