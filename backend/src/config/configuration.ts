export default () => ({
  port: parseInt(process.env.PORT ?? '3000', 10),
  adminApiKey: process.env.ADMIN_API_KEY ?? 'change-me-in-production',
  databaseUrl: process.env.DATABASE_URL,
  zkteco: {
    ip: process.env.ZKTECO_IP ?? '192.168.1.202',
    port: parseInt(process.env.ZKTECO_PORT ?? '4370', 10),
    timeoutMs: parseInt(process.env.ZKTECO_TIMEOUT_MS ?? '15000', 10),
    inport: parseInt(process.env.ZKTECO_INPORT ?? '4000', 10),
    mock: process.env.ZKTECO_MOCK === 'true',
  },
});
