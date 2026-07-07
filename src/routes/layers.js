/**
 * routes/layers.js
 * GET /layers – returns the list of MapLibre layer definitions for the frontend.
 *
 * In production this would query PostGIS or GeoServer.
 * For now, returns a static config that mirrors the frontend fallback.
 * Tile sources use a local tile server (no Mapbox, no API key required).
 */

const { Router } = require('express');

const router = Router();

const TILE_BASE = process.env.TILE_BASE_URL || 'http://localhost:9000';

// ---------------------------------------------------------------------------
// Layer registry
// Extend this array to expose new layers to the frontend dynamically.
// ---------------------------------------------------------------------------
const LAYERS = [
  {
    id: 'ortho-layer',
    name: 'Orthophoto',
    type: 'raster',
    tiles: [`${TILE_BASE}/tiles/ortho/{z}/{x}/{y}.png`],
    visible: true,
  },
  {
    id: 'contour-layer',
    name: 'Contour Lines',
    type: 'line',
    url: '/data/contour.geojson', // served by frontend /public
    visible: true,
    paint: {
      'line-color': '#ff4444',
      'line-width': 1,
      'line-opacity': 0.85,
    },
  },
];

// GET /layers
router.get('/', (_req, res) => {
  res.json(LAYERS);
});

module.exports = router;
