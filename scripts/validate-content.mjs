import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { extname, resolve } from "node:path";
import { readFileSync } from "node:fs";
import catalog from "../.quality/content/projects/catalog.js";
import projects from "../.quality/content/projects/index.js";
import profileModule from "../.quality/content/profile.js";
import media from "../.quality/content/media-validation.js";
import { localeCodes, validateDictionaries } from "./quality-helpers.mjs";

const require = createRequire(import.meta.url);
const { profile } = profileModule;
projects.validateProjects(catalog.projectCatalog);
const messageCount = validateDictionaries();
const assets = catalog.projectCatalog.flatMap(project => project.assets.map(asset => ({ ...asset, prefix: "/images/projects/" })));
if (profile.portrait) {
  assert(profile.portrait.publicationApproved, "Portrait approval is required");
  assert(localeCodes.every(locale => profile.portrait.alt[locale]?.trim()), "Portrait alt text is required for all locales");
  if (profile.portrait.heroMask) {
    const mask = profile.portrait.heroMask;
    assert(/^\/images\/profile\/[a-zA-Z0-9_-]+\.svg$/.test(mask), "Invalid hero mask path");
    const source = readFileSync(resolve(process.cwd(), "public", mask.slice(1)), "utf8");
    assert(/<svg\b[^>]*viewBox="0 0 480 640"/.test(source), "Invalid portrait mask viewBox");
    assert.equal(profile.portrait.width * 640, profile.portrait.height * 480, "Portrait mask aspect ratio mismatch");
  }
  assets.push({ ...profile.portrait, prefix: "/images/profile/" });
}
if (assets.length) {
  // Next already locks sharp for image optimization. Reuse that installed
  // decoder for now; declare a direct dev dependency at the npm handoff.
  let sharp;
  try {
    try { sharp = require("sharp"); }
    catch { sharp = createRequire(require.resolve("next/package.json"))("sharp"); }
  } catch {
    throw new Error("Approved-media validation needs sharp. Install it with npm and commit the generated lockfile.");
  }
  const formats = { ".webp": "webp", ".png": "png", ".jpg": "jpeg", ".jpeg": "jpeg", ".avif": "heif" };
  for (const asset of assets) {
    const file = media.assertLocalMedia(asset.src, asset.width, asset.height, asset.prefix);
    const metadata = await sharp(file, { failOn: "error" }).metadata();
    assert.equal(metadata.width, asset.width, `${asset.src}: actual width differs`);
    assert.equal(metadata.height, asset.height, `${asset.src}: actual height differs`);
    assert.equal(metadata.format, formats[extname(asset.src)], `${asset.src}: unexpected image format`);
    assert(!metadata.exif && !metadata.iptc && !metadata.xmp, `${asset.src}: remove EXIF/IPTC/XMP metadata before publication`);
    assert((metadata.pages ?? 1) === 1, `${asset.src}: approved derivatives must be still images`);
  }
}
console.log(`Content OK: ${catalog.projectCatalog.length} records, ${localeCodes.length} locales, ${messageCount} message keys, ${assets.length} registered media files.`);
if (!assets.length) console.log("No approved media yet; image decoding is not exercised until assets are registered.");
