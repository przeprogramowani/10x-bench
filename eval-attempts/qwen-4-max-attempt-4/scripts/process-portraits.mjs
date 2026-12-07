/**
 * Przygotowuje portrety twórców pod ciemny motyw strony:
 * usuwa białe tło (chroma-key) i zastępuje je kolorem ink-800 (#141422).
 * Uruchom: node scripts/process-portraits.mjs
 */
import sharp from 'sharp';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const BG = { r: 20, g: 20, b: 34 };

for (const name of ['przemek', 'marcin']) {
  const path = join(root, 'public', 'img', `${name}.webp`);
  const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];
    const whiteness = Math.min(r, g, b);
    let alpha = a;
    if (whiteness > 235) alpha = 0;
    else if (whiteness > 205) alpha = Math.round(a * ((235 - whiteness) / 30));
    data[i + 3] = alpha;
  }

  const keyed = sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } });
  await keyed
    .flatten({ background: BG })
    .webp({ quality: 88 })
    .toFile(path + '.tmp');

  const { rename } = await import('node:fs/promises');
  await rename(path + '.tmp', path);
  console.log(`✔ ${name}.webp — białe tło usunięte`);
}