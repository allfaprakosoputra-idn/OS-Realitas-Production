# OS.Realitas — Character & World Style Bible

## 1. Core rule

The visual identity is the contrast between:

- **A consistent 2D illustrated character** with thick ink contour and minimal face acting.
- **A fully 3D stylized world** with real perspective, set geometry, materials, props, lighting and camera depth.

The character is not a 3D mannequin. Buildings and props are not flat picture cards.

The uploaded reference archive contains multiple story types and locations—ship, western street, casino, kitchen, classroom, office, city, bar, medieval settings, battlefield and conceptual/science visuals. The recurring visual system is the character construction and the cinematic staging, not one specific costume or environment.

## 2. Character Bible — fixed design, variable wardrobe

### 2.1 Fixed construction (do not change between topics)

1. Oversized pale/ivory, near-circular head.
2. Bold dark-plum/near-black ink outline with rounded ends and corners.
3. Minimal face: simple eyes, eyebrows and mouth. Expressions must read at phone scale.
4. Compact capsule/bean torso, filled with the main clothing color.
5. Thin dark line-art arms and legs; small simplified hands and compact feet.
6. Flat 2D drawing with restrained painted shading. No realistic skin pores, volumetric 3D facial anatomy, glossy eyes or 3D mannequin lighting.
7. Stable head-to-body relationship, outline weight, face placement and limb language across recurring characters.

The model can have different face acting, hair, facial hair, glasses, skin tone and role accessories. These variations must not change the underlying visual grammar.

### 2.2 Variable wardrobe and role identity

Clothing changes with the content, while the construction stays fixed. Available wardrobe families include:

| Story/topic | Wardrobe and visual cues |
| --- | --- |
| Food / kitchen | Chef coat, toque, apron, utensils |
| Ship / maritime | Sailor or captain uniform, naval cap |
| Western / historical | Cowboy coat, broad hat, belt, pouch |
| School / learning | Student clothes, backpack, books |
| Science / medicine | Lab coat, medical coat, glasses, badge |
| Office / modern society | Shirt, jacket, tie, briefcase, laptop |
| Military / conflict | Simple uniform, helmet, rank/badge accents |
| Sports | Team shirt, cap, simple sports props |
| Bar / casino | Shirt, vest/jacket, role-appropriate accessories |
| Medieval / fantasy | Tunic, robe, cloak, simple crown or armor details |

Wardrobe details are graphic 2D layers. They are not a reason to redesign head, face, torso silhouette or outline weight.

### 2.3 Face and acting library

Expressions: deadpan/neutral, friendly, happy, stern, angry, sad, surprised, thinking, laugh and tired.

Actions: idle, walk, run, point, offer, react and sit.

Poses: neutral, hands-on-hips, arms-crossed, thinking and presenting.

Use broad readable pose/expression changes. Avoid tiny facial details that disappear at 9:16 mobile size.

### 2.4 Character reuse examples

The same base illustration system should support all of these without changing its defining head/face/body language:

```tsx
<IllustratedCharacter2D preset="chef" wardrobe="chef" hat="chef" />
<IllustratedCharacter2D preset="sailor" wardrobe="sailor" hat="sailor" />
<IllustratedCharacter2D preset="cowboy" wardrobe="western" hat="cowboy" facialHair="mustache" />
<IllustratedCharacter2D preset="scientist" wardrobe="lab-coat" accessory="glasses" />
<IllustratedCharacter2D preset="office-worker" wardrobe="office" accessory="tie" />
```

## 3. World Bible — environment follows the story

A world is a real 3D scene composed from reusable sets and props. Select the world that supports the narration and keep it continuous between camera cuts.

### 3.1 World types and set ingredients

| Environment | Typical 3D set dressing |
| --- | --- |
| Ship | Hull, planked deck, railings, mast, sails, rigging, ocean, ship wheel, barrels and crates |
| Western town | Timber storefronts, false fronts, windows, doors, awnings, signs, sandy road, boardwalk, telegraph poles and wires |
| Casino | Slot machines, reel displays, counters, stools, red/gold trim and warm practical lights |
| Kitchen | Cabinets, worktop, backsplash, stove, fridge, sink, table, utensils and overhead lamps |
| Classroom | Blackboard, clock, windows, desks, chairs, books and classroom signage |
| Office | Glass windows/partitions, desks, chairs, laptops, phones, lamps and plants |
| Laboratory | Work benches, screens, microscopes, beakers, cabinets and glassware |
| Modern city | Road, sidewalks, buildings, windows, streetlights, storefronts, cars and vegetation |
| Medieval village | Houses, pitched roofs, cobbled/dirt paths, stalls, barrels, crates and trees |
| Battlefield | Terrain, trenches, sandbags, tents, crates, barriers, smoke/fog and flags |
| Bar | Counter, shelves, bottles/mugs, stools, tables and pendant lights |

Environment-specific asset modules can be added as the storyboard requires. A world should not be reduced to a generic floor plus random boxes.

### 3.2 3D visual treatment

- Stylized cartoon / painterly 3D rather than flat 2D backgrounds or photorealistic scans.
- Recognizable geometry and silhouettes at wide scale.
- Material variation: wood grain/color blocks, painted walls, glass, metal, fabric, stone, sand, water.
- Layered composition: foreground occlusion, hero action midground, readable background set and horizon/room closure.
- Scene-specific lighting: warm practicals for interiors, daylight for exterior, colored accents for night/casino, atmospheric haze for scale.
- Props are placed to explain the action, not just decorate empty space.

### 3.3 Prop library

Use 3D reusable objects and attach/place them in world space. Current starter props include barrels, crates, desks, chairs, tables, lamps, books, mugs, phones, laptops, microscopes, beakers, briefcases, coins, ship wheels, toolboxes, plants, blackboards, stools and notice boards.

Add hero props per story as needed: a steering wheel for a ship, a slot machine for a casino, a pot for a chef, a school project on a classroom desk, or a specific conceptual object for an explanatory scene.

## 4. Camera grammar and storytelling

A typical scene uses:

1. **Wide:** establish geography and world continuity.
2. **Medium:** show the character and interaction.
3. **Close:** prioritize face/gesture/reaction.
4. **Insert:** isolate the object or environmental detail that advances the narration.

Do not change location on every cut. Use cuts to reveal new information inside the same world. Keep the character's wardrobe, scale, palette and identity consistent throughout the scene.

For portrait 9:16, prioritize one hero character and clear vertical set depth. For landscape 16:9, reveal more side geography and ensemble interactions.

## 5. Active implementation

| File | Responsibility |
| --- | --- |
| `paintIllustratedCharacter.ts` | Fixed 2D character proportions and modular graphic layers |
| `IllustratedCharacter2D.tsx` | Transparent CanvasTexture billboard and ground contact shadow |
| `WorldKitCatalog.ts` | Content-driven environment profiles and default character roles |
| `ModularEnvironment3D.tsx` | Kitchen, classroom, office, lab, modern city, medieval village, battlefield and bar blockouts |
| `NarrativeEnvironment3D.tsx` | Ship and casino starter environments |
| `WesternTownEnvironment3D.tsx` | Western street environment |
| `StoryProp3D.tsx` | Reusable 3D prop primitives |
| `StoryCameraTimeline.ts` | Environment-aware wide/medium/close/insert shots |
| `WorldScene.tsx` | Composes selected world, camera, lighting and character |

### Example scene selection

```tsx
<WorldScene environment="ship" characterPreset="sailor" wardrobe="sailor" />
<WorldScene environment="kitchen" characterPreset="chef" wardrobe="chef" />
<WorldScene environment="laboratory" characterPreset="scientist" wardrobe="lab-coat" />
<WorldScene environment="western-town" characterPreset="cowboy" wardrobe="western" />
```

## 6. Frame determinism

All rendered character movement, facial changes, prop movement, environment animation and camera changes must be derived from the Remotion frame. Do not use browser timers or unsynchronized imperative animation for final renders.

## 7. Maturity and known limits

- The universal character painter and wardrobe API are integrated. The output is drawn procedurally on Canvas2D, not assembled from independently authored PNG cutouts yet.
- Character artwork is a front-facing camera card. Per-angle turn sheets and a true sprite atlas for side/back views are not yet implemented.
- Environment kits are not equally finished. Western town, ship and casino are the most detailed procedural starters. Other worlds are modular blockouts and need more art direction and prop density.
- Props are starter geometry. Hero props should be refined or replaced by hand-authored GLB assets as production needs mature.
- Depth separation is currently supported through geometry, perspective, fog, shadows and lighting. A polished depth-of-field/post-processing stack is still future work.
- Facial acting is expression-driven; automatic audio-to-phoneme lip-sync is not implemented.

The goal is a consistent illustrated character identity that can move from story to story, while every world is purpose-built for the content.
