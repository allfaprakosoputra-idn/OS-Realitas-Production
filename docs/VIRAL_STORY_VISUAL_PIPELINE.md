# OS.Realitas — Story Visual Pipeline

## Current visual architecture

The default system is **2D illustrated character + stylized 3D world**. The character identity is fixed and reusable; wardrobe and props vary by story. Environments are separate 3D world kits selected to support the narration.

The earlier true-3D character rig remains an optional experiment. It is not the active character design.

See:
- [Character & World Style Bible](CHARACTER_AND_WORLD_STYLE_BIBLE.md)
- [README](../README.md)

## Reference-derived story grammar

The uploaded example collection covers different environments and topics, including maritime scenes, western town, casino, domestic interiors, classroom, office/city, bar and science/concept visuals.

Common storytelling principles:

1. Keep a recognizable recurring cast.
2. Change clothing, hats and accessories according to story role without changing the base character design.
3. Build a coherent 3D set that belongs to the story.
4. Put props where the action needs them; props should support cause-and-effect, not act as random decoration.
5. Cut between wide, medium, close and insert shots.
6. Preserve set, cast and wardrobe continuity between cuts.
7. Make expressions and actions legible at phone size.
8. Use foreground/midground/background, perspective, light, shadow and atmospheric depth.

## Production order

1. **Lock character identity:** preset, head/face language, palette, line weight and body proportions.
2. **Choose wardrobe:** outfit, hat/hair, accessory and role color. Do not redesign the base character.
3. **Select a world kit:** ship, western town, casino, kitchen, classroom, office, lab, modern city, medieval village, battlefield or bar.
4. **Add hero props:** choose a small number of objects needed by the story beat.
5. **Block the story:** define what changes in each beat—action, expression, prop state or location.
6. **Plan coverage:** wide → medium → close → insert, adjusted to the voice-over.
7. **Animate by frame:** derive every change from Remotion frame numbers.
8. **Review both ratios:** portrait prioritizes hero character and vertical depth; landscape reveals more geography and ensemble action.

## Code map

- `paintIllustratedCharacter.ts`: universal 2D character drawing rules and wardrobe layers.
- `IllustratedCharacter2D.tsx`: camera-facing flat character in 3D space.
- `WorldKitCatalog.ts`: environment and character-role defaults.
- `ModularEnvironment3D.tsx`: reusable environment families.
- `NarrativeEnvironment3D.tsx`: ship and casino starter worlds.
- `WesternTownEnvironment3D.tsx`: western street set.
- `StoryProp3D.tsx`: reusable 3D prop primitives.
- `StoryCameraTimeline.ts`: environment-aware shot types.
- `WorldScene.tsx`: scene composition.

## Current limitations

The character painter is procedural Canvas2D rather than a library of separately authored PNG body parts. The character currently faces the camera; dedicated side/back illustration sheets are not yet available. Western, ship and casino sets are more developed than the other modular environment blockouts. Many hero props still need higher-quality authored 3D models. Automatic audio lip-sync and post-processed depth of field are not implemented.
