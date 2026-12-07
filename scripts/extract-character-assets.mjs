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

// Hand drawings are authored vector variants on the same artboard. They are
// generated deterministically so they are recreated after every clean install.
const ink = "#241326";
const skin = "#F5F0F4";
const handShapes = {
  open: `<path d="M375 650 C372 642 373 632 378 626 C382 622 387 624 388 630 L389 616 C390 609 399 610 400 617 L400 628 L403 618 C405 611 414 615 413 622 L411 635 L415 629 C420 623 427 629 423 636 L414 650 C409 660 399 665 389 661 Z" fill="${skin}" stroke="${ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M388 638 L389 629 M400 638 L402 629 M411 641 L416 635" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`,
  grip: `<path d="M375 650 C370 642 373 632 379 627 C385 622 392 626 395 632 L402 641 C406 647 401 653 395 651 L388 644 C385 642 382 645 384 649 C388 657 399 659 406 653 C414 646 416 636 411 628 C408 623 414 618 420 622 C429 630 427 646 418 656 C407 670 388 670 378 660 Z" fill="${skin}" stroke="${ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M394 632 Q401 627 407 634 M389 648 Q397 654 405 648" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`,
  fist: `<path d="M375 650 C371 642 373 632 379 628 L380 618 C381 611 390 611 392 618 L393 613 C395 606 404 608 405 615 L406 619 C409 613 418 617 416 624 L415 631 C422 628 428 635 423 643 L416 655 C408 666 387 667 378 658 Z" fill="${skin}" stroke="${ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M382 633 L398 633 M397 624 L407 625 M407 634 L416 634" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`,
  point: `<path d="M378 650 C372 644 373 634 379 629 L405 606 C411 601 418 608 412 614 L398 630 L418 626 C426 625 429 634 421 638 L399 646 L410 650 C418 653 414 662 406 661 L389 659 C384 658 380 655 378 650 Z" fill="${skin}" stroke="${ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
  pinch: `<path d="M377 650 C372 643 374 633 381 629 L400 617 C407 613 414 620 407 626 L397 634 L412 632 C420 632 422 641 414 644 L398 648 C403 653 399 661 391 660 L382 657 Z" fill="${skin}" stroke="${ink}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M397 634 Q402 639 407 641" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`,
};
const wrapSvg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="1000" viewBox="0 0 600 1000">${body}</svg>`;
for (const [pose, shape] of Object.entries(handShapes)) {
  const right = wrapSvg(shape);
  const left = wrapSvg(`<g transform="translate(600 0) scale(-1 1)">${shape}</g>`);
  for (const [side, source] of [["right", right], ["left", left]]) {
    const target = path.join(publicAssetRoot, "svg/limbs", `hand_${pose}_${side}.svg`);
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, source, "utf8");
  }
}

if (svgEntries.length !== 110 || JSON.parse(bundle["manifest.json"]).asset_count !== 110) {
  throw new Error(`Expected 110 original SVG assets; found ${svgEntries.length}`);
}

const authoredHandCount = fs.readdirSync(path.join(publicAssetRoot, "svg/limbs"))
  .filter((name) => /^hand_(open|grip|fist|point|pinch)_(left|right)\.svg$/.test(name)).length;
if (authoredHandCount !== 10) {
  throw new Error(`Expected 10 authored hand variants; found ${authoredHandCount}`);
}

console.log(`Extracted ${svgEntries.length} base SVG assets and authored ${authoredHandCount} hand variants.`);
