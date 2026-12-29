import { cpSync } from 'node:fs';

// Include licenses and let next-pwa precache the assets for offline rendering.
for (const directory of ['cmaps', 'standard_fonts']) {
  cpSync(`node_modules/pdfjs-dist/${directory}`, `public/pdfjs/${directory}`, { recursive: true });
}
