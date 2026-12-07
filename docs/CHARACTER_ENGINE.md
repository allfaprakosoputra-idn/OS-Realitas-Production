# Character Engine — implementation notes

The current active direction is defined by [CHARACTER_AND_WORLD_STYLE_BIBLE.md](./CHARACTER_AND_WORLD_STYLE_BIBLE.md).

## Current default

- Character: flat 2D illustration with invariant OS.Realitas head, face, outline, capsule torso and thin line-art limbs.
- Wardrobe: variable by story role; use the wardrobe and accessory props in `paintIllustratedCharacter.ts`.
- World: fully 3D stylized environment selected through `WorldScene environment`.
- Camera: wide, medium, close and insert shot language from `StoryCameraTimeline.ts`.

## Current files

- `src/three/characters/paintIllustratedCharacter.ts` — the universal 2D character painter and wardrobe layer library.
- `src/three/components/IllustratedCharacter2D.tsx` — CanvasTexture billboard integration.
- `src/three/story/WorldKitCatalog.ts` — environment profiles and character defaults.
- `src/three/environments/ModularEnvironment3D.tsx` — modular interior/exterior world blockouts.
- `src/three/components/StoryProp3D.tsx` — reusable 3D prop primitives.
- `src/three/story/StoryCameraTimeline.ts` — frame-based camera coverage.
- `src/three/WorldScene.tsx` — world, character, lighting and camera orchestration.

## Older implementations

`paintStickman.ts` / `StickmanCharacter.tsx` and `paintWesternCartoon.ts` / `WesternCartoonCharacter.tsx` are earlier character prototypes. `StylizedCharacter3D.tsx` is an optional true-3D character experiment. They are retained for comparison and are not the active standard.

## Known limits

The active 2D artwork is generated procedurally on one CanvasTexture, not yet assembled from independent transparent PNG parts. It uses a frontal billboard, not full turn-around sheets. Wardrobe presets and world sets are starter templates; detailed hand-authored asset packs, face visemes, complex hand interaction, character pairs and polished 3D hero props remain future development.
