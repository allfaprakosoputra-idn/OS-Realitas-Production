# 3D Story World Pipeline

## Purpose

Translate the visual grammar of the two supplied animation contact sheets into a reusable OS.Realitas production system. The target is not a frame-by-frame copy of the source images or their exact character designs. It is a reusable visual method: recurring stylized 3D characters, continuous purpose-built sets, strong visual acting, and a sequence of deliberate camera cuts.

## What the two sheets communicate

### Ship story

The first sheet maintains a ship as a continuous world: timber deck, red hull, rails, mast, sails, ropes, open ocean and a storm/night variant. The characters recur in the same setting, with role-coded hats and costumes. The sequence alternates between establishing views, two-character dialogue, face close-ups, deck-level details, ship/wave inserts and wide atmospheric shots.

### Casino story

The second sheet keeps the casino interior continuous: repeated slot machines, red/gold trim, warm ceiling lights, stools and a consistent floor plan. A small recurring cast moves through the space. The sequence uses medium character shots, face close-ups, machine/reel inserts, money/controls and other cause-and-effect details.

## Visual rules to carry into OS.Realitas

1. **Characters are 3D objects.** Use volumetric heads, torso, hands, feet, clothing and accessories. A character should read correctly from front, side and three-quarter camera angles.
2. **Silhouette before detail.** Large readable heads, compact torsos, clear limb separation and role-specific accessories should identify a character in a wide shot.
3. **Acting must read at close range.** Eyes, brows, mouth, head tilt and hand pose are separate controls. Use broad expression differences rather than tiny micro-detail.
4. **Sets must feel inhabited.** Build floor, walls/rails, foreground props, mid-ground objects and background structures. Avoid the empty stage + isolated boxes look.
5. **Keep continuity.** The same character keeps its palette, costume, scale and role across cuts. Reuse the same environment modules and prop placements throughout the sequence.
6. **Cut with purpose.** Use a wide shot to establish geography, a medium shot for action/dialogue, a close shot for reaction, and an insert for the object or consequence.
7. **Control depth.** Use foreground occlusion, layered set dressing, atmospheric fog, directional light, contact shadows and restrained depth-of-field.
8. **Use captions as beats.** Short readable text can mark the phrase/action beat, but should not cover the face or critical prop.

## Current implementation

### 3D character rig

`src/three/characters/StylizedCharacter3D.tsx` builds a procedural character from actual Three.js meshes:

- Head, ears, eyes, pupils, eyebrows and a mesh mouth.
- Separate upper/lower arms and legs with pivot groups.
- Torso, pelvis, shoes and costume details.
- Chef toque, captain/sailor cap, pirate hat, baseball cap and beanie.
- Role palettes for chef, captain, sailor, casino-player, companion, analyst and generic cast.
- Frame-based idle, walk, run, point, react and sit blocking.
- Expression variants: neutral, happy, angry, shock, sad, laugh and thinking.
- A held-prop node attached to the selected hand group.

This is a true 3D starter rig. Its geometry is procedural and intentionally stylized; it is not yet a production sculpt or a full animator-ready GLB/FBX skeleton.

### Environment kits

`src/three/environments/NarrativeEnvironment3D.tsx` currently contains:

**Ship**
- Ocean plane and stylized wave rings.
- Red hull and timber deck planks.
- Rails, posts and brass trim.
- Mast, sails and rigging.
- Crates, barrels and a ship wheel.

**Casino**
- Dark red floor and rear wall.
- Repeated slot machine modules with reels, controls and gold trim.
- Stools, counter, ceiling ribs and warm lamps.

These are reusable procedural sets. Additional environments should be built as sibling components that follow the same layered-set approach.

### Camera and story timeline

`src/three/story/StoryShotTimeline.ts` defines a frame-based shot list for each environment. The demo uses four visual scales:

| Shot | Job |
| --- | --- |
| Wide | Establish the location and screen geography |
| Medium | Show character interaction and body acting |
| Close | Emphasize reaction and facial expression |
| Insert | Isolate a prop, control, or environmental detail |

Camera positions and look targets are explicit data, so a storyboard can control cuts without relying on random camera movement.

## Using the environment kits

The default composition is a technical showcase that cuts from the ship scene to the casino scene. For actual narrative production, select one stable set for the scene:

```tsx
<WorldScene environment="ship" />
<WorldScene environment="casino" />
```

For a new story, keep a stable cast definition and create a scene-specific shot list. Character variants should be created as preset data, not by changing identity-critical features between cuts.

## Production workflow

1. **Lock the cast:** choose each recurring character's role, palette, hat/hair, body scale and costume.
2. **Build the world:** choose a set kit and place props that the story actually uses.
3. **Block story beats:** one action or reaction per beat; avoid changing location without an establishing shot.
4. **Design coverage:** wide → medium → close → insert, adjusting the order to match the narration.
5. **Animate:** drive root movement, joint angles, expressions and props from Remotion frame numbers.
6. **Add captions:** align short captions/subtitles with the same frame ranges as the actions.
7. **Render and review:** inspect both 9:16 and 16:9 framing; the portrait version will require closer camera distances and fewer characters in a frame than landscape.

## Current limitations and next development

- Characters use procedural mesh geometry. A hand-authored GLB/FBX library would add stronger silhouette control, richer clothing folds, and reusable animation clips.
- Fingers are still simplified; gripping/hand contact requires more detailed hand geometry and prop-specific attachment transforms.
- Current pose library is blocking-level. It needs more action cycles, root travel, sitting on actual furniture, interaction pairs and better foot planting.
- Face acting uses mesh positions/scales. Blendshapes and lip-sync visemes are not implemented.
- Ship and casino are starter sets; additional scene families, weather variants, crowds, foreground occluders and richer set props remain to be developed.
- True depth-of-field/post-processing is not yet added. Current depth separation comes from camera perspective, geometry, fog and lighting.

The important architectural shift is complete: OS.Realitas can now stage a three-dimensional cast inside three-dimensional story environments and cover the action with a repeatable shot language.
