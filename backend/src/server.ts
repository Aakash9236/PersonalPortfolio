import 'dotenv/config';
import path from 'node:path';
import cors from 'cors';
import express, { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import { repo } from './db/repository.js';
import { adminRouter } from './routes/adminRoutes.js';
import { publicRouter } from './routes/publicRoutes.js';

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : ['http://localhost:5173'],
    credentials: true,
  })
);
app.use(express.json({ limit: '5mb' }));

// Serve uploaded images, videos, and resume PDFs when using local storage
app.use('/uploads', express.static(path.resolve(process.cwd(), 'uploads')));

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'aakash-portfolio-api',
    databaseMode: repo.mode,
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', publicRouter);
app.use('/api/admin', adminRouter);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[API Error]', err);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

async function bootstrap() {
  await repo.init();
  app.listen(PORT, () => {
    console.log(`[API] Portfolio backend listening on http://localhost:${PORT} (mode: ${repo.mode})`);
  });
}

bootstrap();
