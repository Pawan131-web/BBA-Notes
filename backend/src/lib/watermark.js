// backend/src/lib/watermark.js
// Generates the SVG watermark overlay and applies it using sharp.
// Watermark parameters match frontend/scripts/buildPapers.mjs identically.

import { WATERMARK_CONFIG } from '../config/watermark.js'

function escapeXml(unsafe) {
  return String(unsafe).replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<':
        return '&lt;'
      case '>':
        return '&gt;'
      case '&':
        return '&amp;'
      case '\'':
        return '&apos;'
      case '"':
        return '&quot;'
      default:
        return c
    }
  })
}

/**
 * Generates an SVG watermark overlay matching frontend/scripts/buildPapers.mjs
 * @param {number} width
 * @param {number} height
 * @param {string} [customText]
 * @returns {Buffer}
 */
export function generateWatermarkSvg(width, height, customText) {
  const text = customText || process.env.WATERMARK_TEXT || WATERMARK_CONFIG.defaultText
  const { pattern, cornerLabel } = WATERMARK_CONFIG

  const svg = `
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="wm-pattern" width="${pattern.width}" height="${pattern.height}" patternUnits="userSpaceOnUse" patternTransform="rotate(${pattern.angle})">
          <text x="${pattern.textX}" y="${pattern.textY}" font-family="${pattern.fontFamily}" font-size="${pattern.fontSize}" font-weight="${pattern.fontWeight}" fill="${pattern.fill}">${escapeXml(text)}</text>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#wm-pattern)" />
      <text x="${width - cornerLabel.offsetX}" y="${height - cornerLabel.offsetY}" text-anchor="${cornerLabel.textAnchor}" font-family="${cornerLabel.fontFamily}" font-size="${cornerLabel.fontSize}" font-weight="${cornerLabel.fontWeight}" fill="${cornerLabel.fill}">${escapeXml(text)}</text>
    </svg>
  `.trim()

  return Buffer.from(svg)
}

/**
 * Composites the watermark SVG overlay onto a sharp instance.
 * @param {import('sharp').Sharp} sharpInstance
 * @param {number} width
 * @param {number} height
 * @param {string} [customText]
 * @returns {import('sharp').Sharp}
 */
export function applyWatermark(sharpInstance, width, height, customText) {
  const overlaySvg = generateWatermarkSvg(width, height, customText)
  return sharpInstance.composite([
    {
      input: overlaySvg,
      top: 0,
      left: 0,
    },
  ])
}
