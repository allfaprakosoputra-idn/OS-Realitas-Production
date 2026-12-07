# OS-Realitas-Production

Fondasi produksi video OS.Realitas dengan Remotion, Three.js, React Three Fiber, dan animasi deterministik berbasis frame.

## Visual direction (current default)

**A consistent 2D illustrated character inside a fully 3D stylized world.**

The character's design language is fixed: large pale round head, bold dark ink outline, minimal expressive face, simple capsule torso, thin line-art arms and legs. Clothes, hats, hair, facial hair, accessories and held objects change according to the story, but the underlying character construction stays recognizable.

The environment is not a flat background. It is a perspective 3D set with geometry, materials, lighting, props, foreground/midground/background depth, and a shot plan. Select a different world kit for each story.

Read the authoritative [Character & World Style Bible](docs/CHARACTER_AND_WORLD_STYLE_BIBLE.md) before creating new characters, wardrobes or environments. The extracted [Character Asset Pack v1](docs/CHARACTER_ASSET_PACK_V1.md) documents the modular transparent PNG reference set.

## Output formats

| Format | Resolution | Composition ID |
| --- | --- | --- |
| Portrait | 1080 × 1920 (9:16) | `OSRealitasPortrait` |
| Landscape | 1920 × 1080 (16:9) | `OSRealitasLandscape` |

Both render at 30 fps. `ThreeCanvas` follows the active Remotion composition dimensions.

## Tech stack

- Remotion for composition, frame timing, captions and MP4 rendering.
- Three.js + React Three Fiber for 3D environments, props, camera and lighting.
- Canvas2D + Three.js CanvasTexture for the invariant 2D character artwork.
- GSAP is available for supporting design tools; anything rendered by Remotion must remain frame-deterministic.

## Setup

Requirements: Node.js 22 LTS, npm, and Git.

```bash
npm install
npm run dev
npm run validate
```

Render both formats:

```bash
npm run render:portrait
npm run render:landscape
```

Output files are written to `out/`.

## Character system

### Fixed identity

`src/three/characters/paintIllustratedCharacter.ts` is the current character painter. It locks the proportions and visual grammar while exposing interchangeable design layers.

- **Head and face:** oversized pale circular head, dark plum outline, simple brows/eyes/mouth, minimal shading.
- **Body:** capsule-like torso, simple graphic clothing shapes, thin ink-stroke limbs, small hands and compact shoes.
- **Wardrobe:** casual, chef, sailor, captain, western, sheriff, student, lab coat, office, medical, uniform, armor, sports, mechanic, astronaut, medieval and bartender.
- **Headwear:** none, chef, captain, sailor, cowboy, cap, beanie, helmet, hardhat, hood and crown.
- **Other layers:** hair, moustache/beard, glasses, scarf, tie, badge, headset, backpack, medal and necklace.
- **Acting:** deadpan, friendly, happy, stern, angry, sad, surprised, thinking, laugh; idle, walk, run, point, offer, react and sit.

`IllustratedCharacter2D.tsx` maps that artwork to a transparent camera-facing plane inside the 3D world. It is deliberately not a 3D body mesh.

Example: the same base character language can be dressed for different topics:

```tsx
<IllustratedCharacter2D preset="chef" wardrobe="chef" hat="chef" />
<IllustratedCharacter2D preset="scientist" wardrobe="lab-coat" accessory="glasses" />
<IllustratedCharacter2D preset="cowboy" wardrobe="western" hat="cowboy" facialHair="mustache" />
<IllustratedCharacter2D preset="office-worker" wardrobe="office" accessory="tie" />
```

Every role is a preset starting point. Color and layer props can be overridden per character; do not redraw the head or change the outline language just because a story needs a different costume.

## World / environment system

`WorldScene` accepts an environment key and character styling props. World kits are declared in `src/three/story/WorldKitCatalog.ts`.

| Environment key | Example content | Status |
| --- | --- | --- |
| `western-town` | Main street, timber storefronts, telegraph poles, road props | Detailed procedural starter |
| `ship` | Deck, hull, mast, sails, ocean, ship wheel | Procedural starter |
| `casino` | Slot machines, counter, stools, warm lights | Procedural starter |
| `kitchen` | Cabinets, counter, fridge, table, utensils | Modular blockout |
| `classroom` | Blackboard, windows, desks, chairs | Modular blockout |
| `office` | Windows, desks, laptops, chairs, plants | Modular blockout |
| `laboratory` | Lab benches, beakers, microscope, screen | Modular blockout |
| `modern-city` | Road, sidewalks, buildings, windows, street props | Modular blockout |
| `medieval-village` | Houses, path, barrels, crates, plants | Modular blockout |
| `battlefield` | Terrain, sandbags, tents, crates, barriers | Modular blockout |
| `bar` | Counter, stools, mugs, tables, lamps | Modular blockout |

Example scene selection:

```tsx
<WorldScene environment="ship" characterPreset="sailor" wardrobe="sailor" />
<WorldScene environment="kitchen" characterPreset="chef" wardrobe="chef" />
<WorldScene environment="laboratory" characterPreset="scientist" wardrobe="lab-coat" />
<WorldScene environment="modern-city" characterPreset="office-worker" wardrobe="office" />
```

Use one coherent world kit per story scene. Do not switch to a different environment just to obtain a new camera angle; preserve location continuity and change only shot scale or camera position.

## Props and camera

- `src/three/components/StoryProp3D.tsx` contains reusable 3D props: barrel, crate, desk, chair, table, lamp, book, mug, phone, laptop, microscope, beaker, briefcase, coin, ship wheel, toolbox, plant, blackboard, stool and notice board.
- `src/three/environments/` contains complete environment kits.
- `src/three/story/StoryCameraTimeline.ts` defines wide, medium, close and insert shots. It adjusts camera positions by environment family.
- `src/three/WorldScene.tsx` assembles the selected world, character, light and shot camera.

A practical sequence is: wide to establish geography → medium for dialogue/action → close for reaction → insert for the story object or consequence. All camera motion and character movement derive from Remotion frame numbers.

## Repository structure

- `src/compositions`: portrait/landscape compositions and transitions.
- `src/three/characters`: 2D character painters and role palettes.
- `src/three/components`: billboard characters and reusable props.
- `src/three/environments`: 3D world kits.
- `src/three/story`: world catalog and frame-based shot timelines.
- `src/three/WorldScene.tsx`: scene assembly/orchestration.
- `public/assets`: optional external assets, audio, models and textures.

## Rendering rules

Use `useCurrentFrame()` and derive visual changes from the frame. Do not drive rendered motion with browser timers or unsynchronised imperative animation. The 2D illustration should remain flat and outlined; do not shade it like a 3D mannequin. World geometry and story props remain fully 3D.

## Experiments and legacy paths

- `StylizedCharacter3D.tsx` is an optional true-3D mesh-character experiment. It is not the current character style.
- `NarrativeEnvironment3D.tsx` retains ship/casino environment prototypes.
- `paintWesternCartoon.ts` and `WesternCartoonCharacter.tsx` retain the initial cowboy-specific experiment. The universal painter is now the preferred character system.

## Current maturity

The universal character painter, wardrobe API, environment catalog, camera grammar and reusable prop primitives are now integrated. Western town, ship and casino have the most developed procedural sets. Other environment keys are first-pass modular blockouts and still need more detailed set dressing, material variation, hero props, lighting polish and visual review. The current painter is a procedural drawing system, not a collection of independently authored PNG parts or a full sprite-sheet turn rig.



## Character Rig v2 — integrated Remotion puppet

The original 110-layer SVG character pack is stored in the repository as a compressed source bundle and is automatically expanded by `npm install` into `public/assets/character-rig-v2/svg/`. The integrated runtime assembles the SVG layers on one fixed artboard, with nested elbow, wrist, knee and ankle pivots.

- `src/three/characters/CharacterLayer.tsx`: one vector layer on the shared artboard.
- `src/three/characters/LayeredCharacterRig.tsx`: reusable 2D cutout puppet with wardrobe, expression, pose and action props.
- `scripts/extract-character-assets.mjs`: extracts the compressed SVG bundle into runtime assets.
- `src/compositions/CharacterRigDemo.tsx`: five-wardrobe technical demo.
- New compositions: `OSRealitasCharacterRigPortrait` and `OSRealitasCharacterRigLandscape`.

Run `npm install`, then `npm run render:character:portrait` or `npm run render:character:landscape`. See [Character Rig v2 integration notes](docs/CHARACTER_RIG_V2_INTEGRATION.md).

The integrated rig is a rigid 2D cutout puppet starter. It is not full mesh deformation; elbow/knee gap fixes, additional hand poses and profile views remain future work.


## Character Rig v2.1 — joint articulation and 3D object interaction

Character Rig v2.1 adds five grip states (open, grip, fist, point, pinch) for both hands, elbow/knee seam patches, continuous walk/run cycles, and a Three.js billboard puppet that can attach real `StoryProp3D` objects to either wrist. The original Canvas2D character path remains available as a fallback.

See [Character Rig v2.1 integration guide](docs/CHARACTER_RIG_V2_1.md).

Example:

```tsx
<WorldScene
  environment="kitchen"
  characterMode="layered-rig"
  wardrobe="chef"
  rigAction="hold"
  heldPropKind="mug"
  handPose="grip"
/>
```

Run the 3D prop-contact demos with `npm run render:interaction:portrait` or `npm run render:interaction:landscape`.


## Character Acting System v2.2

The acting system provides frame-deterministic pickup/place, give/receive handover, talk, explain, think, sit-down and stand-up clips. It also adds a two-character scene option and a world-space 3D prop transfer path.

- `src/three/characters/CharacterActingTimeline.ts`: action clip keyframes and interpolation.
- `src/three/characters/LayeredCharacterRig3D.tsx`: applies acting clip state to the rig.
- `src/three/WorldScene.tsx`: optional second actor and transfer prop.
- `src/compositions/CharacterActingDemo.tsx`: pickup, handover and sit-down demo.
- New compositions: `OSRealitasCharacterActingPortrait` and `OSRealitasCharacterActingLandscape`.

See [Character Acting System v2.2](docs/CHARACTER_ACTING_SYSTEM_V2_2.md).
