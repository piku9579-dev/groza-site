import { renameSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const logoPath = fileURLToPath(new URL("../public/logo.png", import.meta.url));
const tempPath = `${logoPath}.tmp`;

const { data, info } = await sharp(logoPath)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];

  if (r >= 248 && g >= 248 && b >= 248) {
    data[i + 3] = 0;
  } else if (r >= 215 && g >= 215 && b >= 215) {
    const whiteness = Math.min(r, g, b);
    data[i + 3] = Math.min(
      data[i + 3],
      Math.round(((255 - whiteness) / 40) * 255),
    );
  }
}

await sharp(data, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .png()
  .toFile(tempPath);

renameSync(tempPath, logoPath);

console.log(`Saved transparent PNG ${info.width}x${info.height}`);
