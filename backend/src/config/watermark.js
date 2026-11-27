// backend/src/config/watermark.js
// Watermark configuration copied directly from frontend/scripts/buildPapers.mjs
// and frontend/src/constants/papers.js to ensure identical visual output.

export const WATERMARK_CONFIG = {
  defaultText: 'bbaeasynotes.com',
  pattern: {
    width: 340,
    height: 220,
    angle: -30,
    textX: 20,
    textY: 90,
    fontFamily: 'Arial, Helvetica, sans-serif',
    fontSize: 20,
    fontWeight: 'bold',
    fill: 'rgba(0,0,0,0.08)',
  },
  cornerLabel: {
    offsetX: 16,
    offsetY: 16,
    fontFamily: 'Arial, Helvetica, sans-serif',
    fontSize: 12,
    fontWeight: '600',
    fill: 'rgba(0,0,0,0.35)',
    textAnchor: 'end',
  },
}
