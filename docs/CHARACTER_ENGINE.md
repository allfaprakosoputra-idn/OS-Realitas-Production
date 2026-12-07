# Character Engine v1 — 2D ink character in a 3D world

## Intent

OS.Realitas characters are drawn as 2D illustrated figures, but staged inside the Three.js environment. The character card is not intended to look like a 3D mannequin or a chibi sticker. It uses hand-drawn proportions, variable ink, simple facial acting and light painted into the artwork. Three.js supplies world position, perspective, camera movement, scene lighting and ground contact.

Only general construction principles and measurements from the supplied study were implemented. The private reference videos, crops, character designs and comparison sheets were not copied into this repository.

## Design values implemented

| Part | v1 target |
| --- | --- |
| Adult proportion | About 3.5 head heights |
| Head height / width | About 0.94 |
| Head contour | Slight crown point, fuller jaw, narrow chin |
| Head variation | Seeded asymmetry, slight tilt and subtle contour noise |
| Torso | Bean-shaped, widest low, round bottom |
| Adult torso height | About 1.1 head heights |
| Adult leg length | About 1.4 head heights |
| Adult torso width | About 0.8 head widths |
| Arms / legs | Thin ink strokes, not thick tubes |
| Hands | Small ink dots |
| Feet | Short outward-pointing ink strokes |
| Ink | Dark plum `#241726`, directional thick/thin |
| Default face | Lidded / deadpan eyes, small mouth |
| Face restrictions | No blush and no eye catchlights |
| Head shade | Soft crescent, skin shadow multiplier [0.96, 0.86, 0.84] |
| Torso shade | Broad soft gradient, multiplier [0.64, 0.66, 0.74] |

Kid and stout builds are parameterised as well, so their silhouette is not made by simply scaling the adult.

## Files

- `src/three/characters/paintStickman.ts` — Canvas2D drawing primitives, head contour, variable ink ring, shaded fills, face library and action poses.
- `src/three/components/StickmanCharacter.tsx` — CanvasTexture, billboard plane, camera-facing yaw, lit material, cutout depth material and contact shadow.
- `src/three/WorldScene.tsx` — adds the character to the current 3D world and passes the animated camera position.
- `src/three/components/LightingRig.tsx` — key light with shadow casting.

## How the 2D character lives in 3D

1. The painter draws a transparent 600 × 1000 canvas for the requested frame.
2. The canvas becomes a Three.js `CanvasTexture`.
3. The texture is mapped to a vertical plane, so the artwork stays flat 2D.
4. The plane is placed at the ground anchor and turns toward the camera as the camera moves.
5. A Lambert material lets the character pick up scene lighting; the artwork itself carries a soft painted shade.
6. The alpha-aware depth material lets the drawn silhouette participate in the 3D shadow map, with a soft contact blob under the feet.

## Animation

The painter is synchronous and frame-deterministic. It reads Remotion's current frame and redraws the texture; it does not use a browser timer or React Three Fiber `useFrame()`.

Available actions:

- `idle`: planted pose.
- `walk`: alternating legs and arms, 11 frames per step, approximately 5% head-height body bob.
- `point`: one raised arm.
- `react`: both arms raised.

Available expressions:

- `neutral`, `stern`, `smile`, `grin`, `laugh`, `nervous`, `shock`, `dazed`, `relief`.

Seeded shape variation means two characters can share the same model without having identical head contours and tilts.

## Use

```tsx
<StickmanCharacter
  build="adult"
  action="walk"
  expression="neutral"
  facing={1}
  seed={11}
  position={[0, -1.35, 1.2]}
  cameraPosition={camera.position}
  jacketColor="#f2eee6"
  hairColor="#4b342f"
/>
```

## Current limits and next work

This is a first usable character system, not a complete puppet/rig editor yet.

- Character art is currently a frontal 2D card. A dedicated side / three-quarter drawing set and stable turn switching are not implemented.
- Arms use a small action library; hand poses, prop attachment points and per-joint control are not yet implemented.
- The hair option is intentionally simple. Topic-specific hats, clothing kits and accessories should be added as separate reusable drawing layers.
- Lip-sync visemes, timed expression cues, sitting/falling poses and multi-character crowd staging remain future work.
- Visual framing, shadow softness and light response still need human review from the generated MP4s in both aspect ratios.

The intention is to preserve the illustrated 2D identity while allowing the world, depth, camera and lighting to remain fully 3D.
