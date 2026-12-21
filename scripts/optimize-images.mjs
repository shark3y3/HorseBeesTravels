import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const inputDirectory = path.join(root, "assets-original");
const outputDirectory = path.join(root, "public", "images");
const supportedExtensions = new Set([".avif", ".jpeg", ".jpg", ".png", ".tif", ".tiff", ".webp"]);
const qualityLevels = [80, 72, 64, 56, 48, 40];
const maxWidth = 2400;
const targetBytes = 400 * 1024;

function formatBytes(bytes) {
  return `${(bytes / 1024).toFixed(1)} KiB`;
}

async function main() {
  let entries;
  try {
    entries = await readdir(inputDirectory, { withFileTypes: true });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      throw new Error("Create the gitignored assets-original/ folder and place source images there.");
    }
    throw error;
  }

  const images = entries
    .filter((entry) => entry.isFile() && supportedExtensions.has(path.extname(entry.name).toLowerCase()))
    .sort((left, right) => left.name.localeCompare(right.name));

  if (images.length === 0) {
    throw new Error("No supported image files were found in assets-original/.");
  }

  const outputNames = new Set();
  for (const image of images) {
    const outputName = `${path.parse(image.name).name.toLowerCase()}.webp`;
    if (outputNames.has(outputName)) {
      throw new Error(`Multiple originals would overwrite public/images/${outputName}.`);
    }
    outputNames.add(outputName);
  }

  await mkdir(outputDirectory, { recursive: true });

  let totalBefore = 0;
  let totalAfter = 0;
  for (const image of images) {
    const inputPath = path.join(inputDirectory, image.name);
    const outputName = `${path.parse(image.name).name}.webp`;
    const outputPath = path.join(outputDirectory, outputName);
    const beforeBytes = (await stat(inputPath)).size;
    let output;

    for (const quality of qualityLevels) {
      output = await sharp(inputPath)
        .rotate()
        .resize({ width: maxWidth, withoutEnlargement: true })
        .webp({ quality, effort: 5 })
        .toBuffer();
      if (output.byteLength <= targetBytes) break;
    }

    await writeFile(outputPath, output);
    totalBefore += beforeBytes;
    totalAfter += output.byteLength;
    const targetNote = output.byteLength > targetBytes ? " (over 400 KiB target)" : "";
    console.log(`${image.name}: ${formatBytes(beforeBytes)} -> ${outputName} ${formatBytes(output.byteLength)}${targetNote}`);
  }

  console.log(`Total: ${formatBytes(totalBefore)} -> ${formatBytes(totalAfter)}`);
}

main().catch((error) => {
  console.error("Image optimization failed:", error);
  process.exitCode = 1;
});
