# Character Rig v2 — Remotion Integration

## Repository storage

The original SVG source layers are now stored inside the repository as a compressed Git blob:

`src/three/characters/character-rig-v2/assets-v2.json.gz`

When `npm install` runs, `scripts/extract-character-assets.mjs` expands the archive into:

- `public/assets/character-rig-v2/svg/**` — 110 individual original SVG layers.
- `src/three/characters/character-rig-v2/manifest.json` — 600×1000 artboard, source paths, bounds, pivots and asset IDs.
- `src/three/characters/character-rig-v2/rig.json` — anchor map and layer order.
- `src/three/characters/character-rig-v2/poses.json` — 11 frame-ready pose definitions.

SVG is used by the Remotion runtime because it retains vector edges. The separate PNG-only package remains available for Photoshop/design workflows; the GitHub runtime bundle stores the SVG master and JSON rig metadata.

## Assembly architecture

- `CharacterLayer.tsx` renders one SVG on the shared 600×1000 artboard.
- `LayeredCharacterRig.tsx` composes base anatomy, clothing overlays, facial layers and accessories.
- Nested joint groups connect upper/lower arms and thighs/shins so child segments inherit parent rotation.
- `CharacterRigDemo.tsx` demonstrates five outfits with frame-based expression and action changes.
- `Root.tsx` registers dedicated portrait and landscape demo compositions.

## Example

```tsx
<LayeredCharacterRig
  outfit="scientist"
  expression="thinking"
  action="idle"
  accessory="round_glasses"
  scale={1.4}
/>
```

Outfits: `cowboy`, `chef`, `sailor`, `scientist`, `office`, `student`, `worker`, `pilot`, `captain`, `king`.

Expressions: `neutral`, `serious`, `angry`, `happy`, `laugh`, `surprised`, `confused`, `thinking`, `confident`, `tired`.

Actions: `idle`, `speaking`, `walk`, `run`, `sit`. Pose presets are read from the generated `poses.json`.

## Commands

```bash
npm install
npm run dev
npm run validate
npm run render:character:portrait
npm run render:character:landscape
```

The new compositions are named `OSRealitasCharacterRigPortrait` and `OSRealitasCharacterRigLandscape`.

## Important limitations

This is a rigid 2D cutout puppet starter, not a full mesh-deformation rig. Joint pivots are shared and deterministic, but extreme articulation can reveal gaps at elbows or knees. Additional bent-joint drawings, hand-grip variants and side/back anatomy are future work. The five-outfit composition is a technical assembly test, not a final hero animation.
