# Character Acting System v2.2

## Purpose

The acting system adds reusable frame-based action clips without changing the approved 2D character language or the 3D world architecture.

## Acting timeline

`src/three/characters/CharacterActingTimeline.ts` contains deterministic clips and a state sampler:

- `pickup`: reach, grip, lift and settle.
- `place`: lower an object, release and recover.
- `handover-give` / `handover-receive`: coordinated donor/receiver arm actions.
- `talk`: head/body acting and simple mouth-open cycles.
- `explain`: presenting gesture.
- `think`: head tilt and hand-to-face gesture.
- `sit-down` / `stand-up`: body lowering, knee bends and recovery.

All clip values interpolate from the Remotion frame. No browser timers or imperative animation are used.

## Rig integration

`LayeredCharacterRig3D` accepts:
- `actingClip`
- `actingStartFrame`
- `actingDurationInFrames`

The clip drives head, arms, legs, wrist pose, body lean, gaze offset, held-prop scale and held-prop offset. Keyframe fields accumulate from earlier keyframes, so omitted values retain their previous state rather than snapping to neutral.

For `pickup`, `WorldScene` samples the active wrist transform at the grip frame and places the free prop at that exact world-space anchor. The prop then changes ownership from the world to the wrist at the same frame. This is deterministic transform matching, not a physics pickup solver.

For `place`, pass a `placeProp` configuration with the destination world position. The object remains attached to the wrist until the release frame, then continues from the sampled wrist anchor to the destination and settles there. The default release point is 78% of the clip; `releaseAt` can override it.

## Two-character interaction

`WorldScene` accepts a `secondaryCharacter` configuration and a `transferProp` trajectory. This allows two independently dressed character rigs to share one environment while a 3D prop follows a curved world-space transfer arc between them. Unless explicit `from` and `to` positions are supplied, the transfer endpoints are sampled from the donor and receiver wrist transforms, including the left-hand offset. Dual-character shots frame the midpoint of the two actors for portrait and landscape output.

Example:

```tsx
<WorldScene
  environment="kitchen"
  characterMode="layered-rig"
  wardrobe="chef"
  actingClip="handover-give"
  secondaryCharacter={{
    wardrobe: "student",
    actingClip: "handover-receive",
    position: [0.82, 0, 1.4],
  }}
  transferProp={{
    kind: "mug",
    startFrame: 24,
    durationInFrames: 70,
  }}
/>
```

## Demo compositions

- `OSRealitasCharacterActingPortrait`
- `OSRealitasCharacterActingLandscape`

The demo is a 12-second sequence (four 3-second actions): pickup, two-character handover, sit-down and place. During handover the object follows three ownership phases: attached to the donor before transfer, free in a curved world-space path during transfer, then attached to the receiver after arrival. Contact positions are sampled from the same rig transforms used to render each wrist, rather than authored as fixed scene coordinates. The environment camera timeline is remapped across each action to use an establishing view, character framing and a reaction close-up within its 3-second duration. Single-character action cameras track the actor's authored world position; two-character shots frame the pair together.

## Render

```bash
npm install
npm run validate
npm run render:acting:portrait
npm run render:acting:landscape
```

## Limitations

This is a reusable rigid-cutout acting timeline, not a full inverse-kinematics solver. Wrist-to-prop contact is transform-matched for the current front-facing rig, but it is not a physics joint and does not solve arbitrary prop grip geometry. The current mouth-open cycle is a simple expression swap, not phoneme-level audio lip-sync. Handover ownership is staged using deterministic frame ranges rather than a physics joint or continuous inverse-kinematics constraint. Sitting motion is a stylized pose interpolation, not collision-aware chair contact. Camera changes are deterministic shot changes, not a depth-of-field or post-processing system.
