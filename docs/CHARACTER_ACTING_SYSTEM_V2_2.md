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

The clip drives head, arms, legs, wrist pose, body lean and held-prop offset.

## Two-character interaction

`WorldScene` accepts a `secondaryCharacter` configuration and a `transferProp` trajectory. This allows two independently dressed character rigs to share one environment while a 3D prop moves between them.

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

The demo includes pickup, two-character handover and sit-down clips.

## Render

```bash
npm install
npm run validate
npm run render:acting:portrait
npm run render:acting:landscape
```

## Limitations

This is a reusable rigid-cutout acting timeline, not a full inverse-kinematics solver. Prop trajectories are authored in scene coordinates; hand-to-object alignment still needs per-prop contact offsets and visual review. The current mouth-open cycle is a simple expression swap, not phoneme-level audio lip-sync. Sitting motion is a stylized pose interpolation, not collision-aware chair contact.
