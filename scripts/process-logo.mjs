import { renameSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const logoPath = fileURLToPath(new URL("../public/logo.png", import.meta.url));
const tempPath = `${logoPath}.tmp`;

const ICON_MAX_X = 220;
const TEXT_MIN_X = 250;
const ALPHA_CUT = 128;

const ICON = { r: 0, g: 102, b: 255, a: 255 };
const WHITE = { r: 255, g: 255, b: 255, a: 255 };

function isLightOutline(r, g, b) {
  return r > 170 && g > 170 && b > 165;
}

function setPixel(data, i, color) {
  data[i] = color.r;
  data[i + 1] = color.g;
  data[i + 2] = color.b;
  data[i + 3] = color.a;
}

function clearPixel(data, i) {
  setPixel(data, i, { r: 0, g: 0, b: 0, a: 0 });
}

const { data, info } = await sharp(logoPath)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let y = 0; y < info.height; y++) {
  for (let x = 0; x < info.width; x++) {
    const i = (info.width * y + x) * 4;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];

    if (x <= ICON_MAX_X) {
      if (a < ALPHA_CUT || isLightOutline(r, g, b)) {
        clearPixel(data, i);
      } else {
        setPixel(data, i, ICON);
      }
      continue;
    }

    if (x >= TEXT_MIN_X) {
      if (a >= ALPHA_CUT) {
        setPixel(data, i, WHITE);
      } else {
        clearPixel(data, i);
      }
      continue;
    }

    clearPixel(data, i);
  }
}

await sharp(data, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .png({ compressionLevel: 9, palette: false })
  .toFile(tempPath);

renameSync(tempPath, logoPath);

console.log(`Saved industrial logo ${info.width}x${info.height}`);
