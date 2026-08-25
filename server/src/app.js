import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import chatRoutes from './routes/chat.js';

export function createApp() {
  const app = express();
  app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || true }));
  app.use(express.json({ limit: '100kb' }));
  app.get('/health', (_, res) => res.json({ status: 'ok' }));
  app.use('/api/auth', authRoutes); app.use('/api', chatRoutes);
  app.use((err, _, res, __) => { console.error(err); res.status(500).json({ error: 'Unexpected server error.' }); });
  return app;
}
