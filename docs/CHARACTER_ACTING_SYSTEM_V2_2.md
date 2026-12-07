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

For `pickup`, the scene keeps a 3D prop at its authored pickup position until the grip phase; the attached wrist prop then scales in at the matching contact offset. This is deterministic visual staging, not a physics pickup solver.

## Two-character interaction

`WorldScene` accepts a `secondaryCharacter` configuration and a `transferProp` trajectory. This allows two independently dressed character rigs to share one environment while a 3D prop follows a curved world-space transfer arc between them. Dual-character shots widen their camera framing for portrait and landscape output.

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
    from: [-0.46, 1.24, 1.62],
    to: [0.46, 1.24, 1.62],
    startFrame: 24,
    durationInFrames: 70,
  }}
/>
```

## Demo compositions

- `OSRealitasCharacterActingPortrait`
- `OSRealitasCharacterActingLandscape`

The demo is a 9-second sequence (three 3-second actions): pickup, two-character handover and sit-down. During handover the object follows three ownership phases: attached to the donor before transfer, free in a curved world-space path during transfer, then attached to the receiver after arrival. The transfer start/end coordinates are aligned with the two wrist anchors for the current front-facing character view.

## Render

```bash
npm install
npm run validate
npm run render:acting:portrait
npm run render:acting:landscape
```

## Limitations

This is a reusable rigid-cutout acting timeline, not a full inverse-kinematics solver. Prop trajectories are authored in scene coordinates; hand-to-object alignment still needs per-prop contact offsets and visual review. The current mouth-open cycle is a simple expression swap, not phoneme-level audio lip-sync. Handover prop ownership is staged using frame ranges rather than a physics joint or continuous inverse-kinematics constraint. Sitting motion is a stylized pose interpolation, not collision-aware chair contact.
