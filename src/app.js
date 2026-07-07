/**
 * app.js
 * GIS Lab Express backend.
 * Provides the /layers endpoint consumed by the React frontend.
 */

'use strict';

const express = require('express');
const cors = require('cors');
const layersRouter = require('./routes/layers');

// ---------------------------------------------------------------------------
// APP SETUP
// ---------------------------------------------------------------------------

const app = express();
const PORT = process.env.PORT || 3001;

// Parse incoming JSON bodies
app.use(express.json());

// Allow requests from the Vite dev server (and any local origin by default)
app.use(
  cors({
    origin: [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
    ],
    methods: ['GET'],
  })
);

// ---------------------------------------------------------------------------
// ROUTES
// ---------------------------------------------------------------------------

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Layer configuration – primary endpoint used by the frontend
app.use('/layers', layersRouter);

// ---------------------------------------------------------------------------
// 404 handler
// ---------------------------------------------------------------------------
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// ---------------------------------------------------------------------------
// Centralised error handler
// ---------------------------------------------------------------------------
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error('[app] Unhandled error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

// ---------------------------------------------------------------------------
// START SERVER
// ---------------------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`[gisLabBe] Server running at http://localhost:${PORT}`);
  console.log(`[gisLabBe] Layers endpoint: http://localhost:${PORT}/layers`);
});

module.exports = app;
