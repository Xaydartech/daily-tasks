// Makes the icons, the offline helper and the version file before Next.js builds.
import sharp from 'sharp';
import { readFileSync as read, writeFileSync as write, existsSync, mkdirSync } from 'node:fs';

const app = JSON.parse(read('app.config.json', 'utf8')), build = Number(process.env.GITHUB_RUN_NUMBER || 0);
mkdirSync('public', { recursive: true });
const src = existsSync('icon.png') ? 'icon.png' : 'icon.svg';
for (const s of [192, 512]) await sharp(src, { density: 300 }).resize(s, s, { fit: 'contain', background: app.iconBackground }).flatten({ background: app.iconBackground }).png().toFile(`public/icon-${s}.png`);
write('public/version.json', JSON.stringify({ build }));
write('public/sw.js', read('lib/offline-worker.js', 'utf8').replace('__BUILD__', build));
