import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const publicDirectory = path.join(root, "public");
const originalsDirectory = path.join(root, "assets-original");
const manifestPath = path.join(root, "src", "lib", "images.ts");
const imageDirectoryPrefix = "/images/";
const originalExtensions = [".avif", ".jpeg", ".jpg", ".png", ".tif", ".tiff"];

function formatBytes(bytes) {
  return `${(bytes / 1024).toFixed(1)} KiB`;
}

async function fileSize(filePath) {
  try {
    const file = await stat(filePath);
    return file.isFile() ? file.size : null;
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      return null;
    }
    throw error;
  }
}

async function originalSize(stem) {
  for (const directory of [originalsDirectory, path.join(publicDirectory, "images")]) {
    for (const extension of originalExtensions) {
      const bytes = await fileSize(path.join(directory, `${stem}${extension}`));
      if (bytes !== null) return bytes;
    }
  }
  return null;
}

async function main() {
  const manifest = await readFile(manifestPath, "utf8");
  const sources = [...manifest.matchAll(/src:\s*"([^"]+)"/g)].map((match) => match[1]);
  if (sources.length === 0) {
    throw new Error("No image sources were found in src/lib/images.ts.");
  }

  let missing = 0;
  let totalBefore = 0;
  let totalAfter = 0;
  for (const source of sources) {
    if (!source.startsWith(imageDirectoryPrefix) || path.basename(source) !== source.slice(imageDirectoryPrefix.length)) {
      throw new Error(`Unexpected manifest image path: ${source}`);
    }

    const filename = source.slice(imageDirectoryPrefix.length);
    const stem = path.parse(filename).name;
    const webpName = `${stem}.webp`;
    const webpPath = path.join(publicDirectory, "images", webpName);
    const originalBytes = await originalSize(stem);
    const webpBytes = await fileSize(webpPath);
    const preferredBytes = webpBytes ?? originalBytes;

    if (preferredBytes === null) {
      missing += 1;
      console.error(`${source}: missing both WebP and original image`);
      continue;
    }

    if (webpBytes !== null) {
      totalAfter += webpBytes;
      totalBefore += originalBytes ?? 0;
      const before = originalBytes === null ? "original unavailable" : formatBytes(originalBytes);
      console.log(`${source}: ${before} -> ${webpName} ${formatBytes(webpBytes)} (WebP preferred)`);
    } else {
      console.log(`${source}: ${formatBytes(originalBytes)} -> WebP not generated (using original)`);
    }
  }

  if (totalAfter > 0) {
    console.log(`Compared images: ${formatBytes(totalBefore)} -> ${formatBytes(totalAfter)} WebP`);
  }
  if (missing > 0) {
    throw new Error(`${missing} manifest image${missing === 1 ? " is" : "s are"} missing.`);
  }
}

main().catch((error) => {
  console.error("Image check failed:", error);
  process.exitCode = 1;
});
