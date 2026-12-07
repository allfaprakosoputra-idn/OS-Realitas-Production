# Character Rig v2.1 — articulation and 3D prop contact

## What changed

v2.1 extends the original 110-layer SVG kit without changing the base character design.

- Ten hand SVG variants are generated during asset extraction: open, grip, fist, point and pinch for left and right hands.
- A new `LayeredCharacterRig3D.tsx` assembles the SVG layers as flat planes in Three.js space. Joint groups are positioned from the shared 600×1000 artboard anchors in `rig.json`.
- Elbow and knee seam patches bridge the line segments using the wardrobe fill at elbows and skin fill at knees.
- Walking/running limb motion now uses continuous frame-based sine curves rather than switching between two static pose keys.
- A 3D prop can be attached to either wrist. The prop is placed behind the grip-hand artwork, so the fingers visually overlap the object.
- `WorldScene` now accepts `characterMode="layered-rig"` while retaining the previous canvas painter as its default/fallback.

## Hand assets generated at install

The source drawings are authored in `scripts/extract-character-assets.mjs`, not cropped from the reference sheet. They are recreated in `public/assets/character-rig-v2/svg/limbs/` whenever `npm install` runs:

- `hand_open_left/right.svg`
- `hand_grip_left/right.svg`
- `hand_fist_left/right.svg`
- `hand_point_left/right.svg`
- `hand_pinch_left/right.svg`

## Use the modular puppet inside a 3D world

```tsx
<WorldScene
  environment="kitchen"
  characterMode="layered-rig"
  wardrobe="chef"
  expression="friendly"
  rigAction="hold"
  heldPropKind="mug"
  handPose="grip"
  propHand="right"
/>
```

The same API can attach a phone, book, beaker, briefcase, coin or any supported `StoryProp3D` kind. Default hand contact offsets are specialized for the supported held props; pass an explicit offset to `LayeredCharacterRig3D` when creating a new prop.

## Runtime components

- `LayeredCharacterRig3D.tsx`: flat SVG layers in Three.js space, with nested hip/knee, shoulder/elbow and wrist groups.
- `WorldScene.tsx`: selectable legacy Canvas2D character or layered 3D-world puppet.
- `CharacterRigInteractionDemo.tsx`: four integration shots (chef/mug, office/phone, scientist/beaker, student/book).
- `scripts/extract-character-assets.mjs`: original SVG extraction and deterministic hand-variant generation.

## Render and validation

```bash
npm install
npm run validate
npm run render:interaction:portrait
npm run render:interaction:landscape
```

The CI workflow checks that the 110 original SVGs and ten hand variants are present, then renders both interaction-demo formats.

## Known limitations

This remains a rigid 2D cutout puppet, not a deformable skeletal mesh. The contact hand variants are designed for the current frontal illustration and should be refined per object silhouette when new hero props are introduced. Extreme elbow/knee angles can still expose line-art discontinuities; profile/back anatomy, hand rotation variants, hand-specific object grips and full body perspective turns remain future work. The world still provides real 3D props and lighting; the character artwork intentionally remains flat 2D.
