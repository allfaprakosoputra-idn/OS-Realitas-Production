import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {gunzipSync} from "node:zlib";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const bundlePath = path.join(root, "src/three/characters/character-rig-v2/assets-v2.json.gz");
const publicAssetRoot = path.join(root, "public/assets/character-rig-v2");
const metadataRoot = path.join(root, "src/three/characters/character-rig-v2");

if (!fs.existsSync(bundlePath)) {
  throw new Error(`Character asset bundle not found: ${bundlePath}`);
}

const bundle = JSON.parse(gunzipSync(fs.readFileSync(bundlePath)).toString("utf8"));
const svgEntries = Object.entries(bundle).filter(([name, value]) =>
  name.startsWith("svg/") && name.endsWith(".svg") && typeof value === "string"
);

for (const [relativePath, source] of svgEntries) {
  const target = path.join(publicAssetRoot, relativePath);
  fs.mkdirSync(path.dirname(target), {recursive: true});
  fs.writeFileSync(target, source, "utf8");
}

for (const filename of ["manifest.json", "rig.json", "poses.json", "README.md"]) {
  const content = bundle[filename];
  if (typeof content !== "string") {
    throw new Error(`Character bundle is missing ${filename}`);
  }
  fs.mkdirSync(metadataRoot, {recursive: true});
  fs.writeFileSync(path.join(metadataRoot, filename), content, "utf8");
}

const manifest = JSON.parse(bundle["manifest.json"]);
if (svgEntries.length !== 110 || manifest.asset_count !== 110) {
  throw new Error(`Expected 110 original SVG assets; found ${svgEntries.length}`);
}

console.log(`Extracted ${svgEntries.length} original SVG character assets to public/assets/character-rig-v2.`);
