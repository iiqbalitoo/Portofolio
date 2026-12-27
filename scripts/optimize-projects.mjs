/**
 * Builds optimised WebP variants of the project screenshots supplied by the owner.
 * Sources live in design/user-assets/ (original PNGs, unmodified):
 *   project-image-1.png  →  SAMAS (Student Voice · Anonymous Reporting)
 *   project-image-2.png  →  Kemahasiswaan BEM UPNVJ (Student Advocacy · Digital Platform)
 *
 *   node scripts/optimize-projects.mjs
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const OUT_DIR = 'public/assets/images/projects';
await mkdir(OUT_DIR, { recursive: true });

const jobs = [
  {
    source: 'design/user-assets/project-image-1.png',
    name: 'samas',
    widths: [480, 800, 1200, 1893],
    quality: 86,
  },
  {
    source: 'design/user-assets/project-image-2.png',
    name: 'kemahasiswaan',
    widths: [360, 600, 874],
    quality: 88,
  },
];

for (const job of jobs) {
  const meta = await sharp(job.source).metadata();
  const sourceWidth = meta.width ?? job.widths[job.widths.length - 1];
  const widths = [...new Set(job.widths.map((width) => Math.min(width, sourceWidth)))].sort((a, b) => a - b);

  for (const width of widths) {
    const file = `${OUT_DIR}/${job.name}-${width}.webp`;
    const info = await sharp(job.source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: job.quality, effort: 6, smartSubsample: true })
      .toFile(file);
    console.log(`${file} — ${info.width}×${info.height}, ${(info.size / 1024).toFixed(1)} kB`);
  }
}
