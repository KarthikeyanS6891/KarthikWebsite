require('dotenv').config();
const express = require('express');
const cors = require('cors');

const driver = String(process.env.DB_DRIVER || 'mssql').toLowerCase();
const contactRouter =
  driver === 'postgres'
    ? require('./routes/contact.postgres')
    : require('./routes/contact');

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.set('trust proxy', 1);
app.use(express.json({ limit: '64kb' }));

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST'],
  })
);

app.get('/api/health', (_req, res) =>
  res.json({ ok: true, service: 'karthik-website-api', driver })
);
app.use('/api/contact', contactRouter);

app.use((_req, res) => res.status(404).json({ ok: false, error: 'Not found' }));

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT} (driver=${driver})`);
});
