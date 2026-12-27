/**
 * Extracts the supplied character illustration from the user's reference image.
 * Only surrounding header text/rule fragments are patched over with blank paper;
 * the illustration itself is not redrawn, recoloured or regenerated.
 *
 *   node scripts/extract-illustration.mjs
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const SOURCE = 'design/reference-0.jpg';
const OUT_DIR = 'public/assets/images';

const { data, info } = await sharp(SOURCE).raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H, channels: C } = info;

/** Copy a clean paper patch over a rectangle, feathering the boundary. */
function copyPatch(dstX, dstY, w, h, srcX, srcY, feather = 3) {
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = dstX + x;
      const dy = dstY + y;
      if (dx < 0 || dy < 0 || dx >= W || dy >= H) continue;

      const fx = Math.min(1, (Math.min(x, w - 1 - x) + 1) / feather);
      const fy = Math.min(1, (Math.min(y, h - 1 - y) + 1) / feather);
      const a = Math.max(0, Math.min(1, fx * fy));

      const di = (dy * W + dx) * C;
      const si = ((srcY + y) * W + (srcX + x)) * C;
      for (let c = 0; c < 3; c++) {
        data[di + c] = Math.round(data[di + c] * (1 - a) + data[si + c] * a);
      }
    }
  }
}

// Crop window: leaves a paper margin around the sticker composition.
const CROP = { left: 760, top: 2, width: 760, height: 498 };

// --- Remove only the page-header fragments that intrude into the crop -------
// CONTACT ↗ (top-left of crop)
copyPatch(780, 14, 118, 36, 622, 84, 4);
// Header rule under CONTACT (stops where the illustration halo begins)
copyPatch(760, 52, 168, 16, 612, 160, 3);
// PORTFOLIO / 2026 (top-right of crop)
copyPatch(1364, 14, 152, 36, 1318, 402, 4);
// Header rule on the right of the sticker
copyPatch(1402, 54, 118, 16, 1318, 424, 3);

// --- Build the crop data and an alpha edge mask ------------------------------
const FEATHER = 16;
const { width: CW, height: CH, left: CL, top: CT } = CROP;
const cropRgb = Buffer.alloc(CW * CH * 3);
const cropMask = Buffer.alloc(CW * CH, 0);

for (let y = 0; y < CH; y++) {
  for (let x = 0; x < CW; x++) {
    const si = ((CT + y) * W + (CL + x)) * C;
    const di = (y * CW + x) * 3;
    cropRgb[di] = data[si];
    cropRgb[di + 1] = data[si + 1];
    cropRgb[di + 2] = data[si + 2];

    const edge = Math.min(x, CW - 1 - x, y, CH - 1 - y);
    const t = Math.max(0, Math.min(1, edge / FEATHER));
    // Smoothstep for a soft, invisible blend into the paper background.
    cropMask[y * CW + x] = Math.round(255 * t * t * (3 - 2 * t));
  }
}

await mkdir(OUT_DIR, { recursive: true });

const cropped = await sharp(cropRgb, { raw: { width: CW, height: CH, channels: 3 } })
  .joinChannel(cropMask, { raw: { width: CW, height: CH, channels: 1 } })
  .png()
  .toBuffer();

await sharp(cropped).webp({ quality: 92, alphaQuality: 100, effort: 6 }).toFile(`${OUT_DIR}/character-illustration.webp`);
await sharp(cropped).png({ compressionLevel: 9 }).toFile(`${OUT_DIR}/character-illustration.png`);

console.log('Wrote character-illustration.webp/.png', CROP.width, 'x', CROP.height);
