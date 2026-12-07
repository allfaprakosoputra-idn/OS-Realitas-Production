# Western 2D Character + 3D World Pipeline

## Visual direction

The active style follows the supplied character reference:

- Character is a flat 2D illustration with a dark, confident outline.
- Head is oversized, pale and nearly circular.
- Eyes and eyebrows are minimal, heavy-lidded and readable at phone size.
- Moustache, wide-brim cowboy hat, jacket, shirt, belt and utility pouch are separate drawn layers.
- Arms are simplified, legs are long thin strokes and boots are compact.
- The artwork remains flat to camera. It is not a 3D character mesh.

The environment is fully Three.js geometry: a western street with timber buildings, sandy road, boardwalks, awnings, signs, telegraph poles and wires, barrels, distant mesas, blue sky, clouds, sunlight and fog.

## Architecture

### Character artwork

`src/three/characters/paintWesternCartoon.ts`

Draws a transparent 600×1000 Canvas2D illustration for each Remotion frame. Roles include cowboy, sheriff, bartender and townsfolk. Actions include idle, walk, tip-hat and offer. Expressions include deadpan, friendly, angry and surprised.

### Character billboard

`src/three/components/WesternCartoonCharacter.tsx`

- Creates a transparent CanvasTexture from the painter.
- Maps it to a vertical plane with a portrait ratio.
- Rotates the plane toward the active camera.
- Adds a soft ground contact shadow.
- Keeps ink and fills flat, so the 2D artwork does not become shaded like a 3D mannequin.

### World model

`src/three/environments/WesternTownEnvironment3D.tsx`

Contains reusable meshes for:
- Sand road, timber boardwalks and walkway planks.
- Western storefront facades with signs, windows, doors, timber framing and awnings.
- Telegraph poles, insulators and overhead sagging wires.
- Barrels, crates, distant rock formations, clouds and roadside scrub.

Every world element is real 3D geometry or a texture placed on 3D geometry. The background does not use a flat photograph.

### Camera timeline

`src/three/story/WesternTownShotTimeline.ts`

Defines wide, medium and close framing. All shots stay in the same western street, so the viewer can understand that the character remains in one continuous location.

## Main scene

`src/three/WorldScene.tsx` uses `WesternCartoonCharacter` in `WesternTownEnvironment3D`. The cowboy has the reference-like white circular head, broad hat, moustache, tan jacket, teal shirt, belt and utility pouch. The sample timeline includes a small offer gesture and a hat-tip.

The main composition is designed for both 9:16 portrait and 16:9 landscape. Portrait keeps the character large and central; landscape shows more of the storefront row and street width.

## Style guardrails

1. Do not convert the active cowboy into a volumetric 3D mesh.
2. Keep the character outline dark, thick and readable; avoid realistic skin texture, 3D facial depth, or detailed anatomy.
3. Do not make the 3D buildings as flat image cards. They must retain perspective and real geometry.
4. Keep the same western street architecture across camera cuts.
5. Use close-ups for expressions and wide shots to establish street geography.
6. Avoid placing captions across the character's eyes, moustache or hands.

## Optional experiments

`StylizedCharacter3D.tsx` and `NarrativeEnvironment3D.tsx` remain in the repository as optional true-3D character and ship/casino set experiments. They are not the current main style and should not replace the 2D cowboy billboard when building scenes that follow this reference.
