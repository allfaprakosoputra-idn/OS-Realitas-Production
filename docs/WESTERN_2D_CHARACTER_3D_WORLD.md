# Western Town — Environment Case Study

This document describes one environment option inside the wider OS.Realitas system. It is **not** the universal character or world style. The current system-wide rules live in [CHARACTER_AND_WORLD_STYLE_BIBLE.md](./CHARACTER_AND_WORLD_STYLE_BIBLE.md).

## Purpose

Use the western town as a story-specific 3D setting when the narration needs a western street. The character remains the standard 2D OS.Realitas illustration and wears a western wardrobe for this story.

## 3D environment elements

`src/three/environments/WesternTownEnvironment3D.tsx` contains procedural geometry for:

- Sandy road, raised timber boardwalk and walkway planks.
- Wooden storefronts with doors, windows, vertical boards, false fronts and awnings.
- Shop signs, telegraph poles, insulators and sagging overhead wires.
- Barrels, crates, distant mesas, clouds and roadside scrub.
- Daylight palette, atmospheric fog and shadow-casting geometry.

## Character use

The western hat, jacket, belt, moustache and utility pouch are **wardrobe choices**. They are not defining parts of the universal character model. Use the same head, face, outline, capsule torso and thin-limb language when changing to a chef, sailor, scientist, student, office worker or another role.

The current general component is `IllustratedCharacter2D.tsx`, backed by `paintIllustratedCharacter.ts`. The older `WesternCartoonCharacter.tsx` and `paintWesternCartoon.ts` remain as a first western-specific experiment.

## Camera

The western set can use wide, medium, close and insert shots while keeping the same street. The general camera selector is `StoryCameraTimeline.ts`; `WesternTownShotTimeline.ts` is retained for the earlier prototype.

## Extension rule

Do not copy western props into unrelated stories by default. Select props that belong to the chosen world. A science explainer should use lab furniture, glassware and scientific hero props; a ship story should use deck structures, rigging and maritime objects.
