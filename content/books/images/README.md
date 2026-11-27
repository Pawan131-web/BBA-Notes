# BBA Easy Notes — Book Cover Images Directory

This directory stores high-resolution artwork assets for BBA Easy Notes hardcover book covers.

## Artwork Guidelines & Contract

1. **File Naming:**
   - Every file must be named strictly by its canonical subject slug: `<slug>.jpg` (or `.png`, `.webp`).
   - Example: `tu-english-i.jpg`, `tu-business-mathematics-i.webp`.

2. **Dimensions & Aspect Ratio:**
   - **Recommended Dimensions:** $800 \times 1200$ px (portrait 2:3).
   - **Minimum Width:** 800 px.
   - **Maximum File Size:** Under 1.5 MB (prefer optimized WebP or JPEG with quality 85–90).
   - **Landscape Images are Strictly Prohibited.**

3. **Strict Textless Requirement:**
   - Zero baked-in text, typography, numerals, signs, watermarks, or logos.
   - All typography is dynamically rendered in code on top of the image.

4. **No Real People or Recognizable Faces:**
   - Only anonymous silhouettes, hands, backs of heads, or conceptual/still-life objects.

5. **Mandatory License & Credit Requirement:**
   - An image **must never be used** without an authorized entry in `content/books/image-credits.csv`.
   - Columns: `slug,source,license,url,tool`
   - If an image file exists without a corresponding credit row, the intake checker will flag a blocking ERROR.
