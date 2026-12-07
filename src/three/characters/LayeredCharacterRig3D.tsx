import React, {ReactNode, useMemo} from "react";
import * as THREE from "three";
import {useLoader, useThree} from "@react-three/fiber";
import {staticFile, useCurrentFrame} from "remotion";
import poseLibrary from "./character-rig-v2/poses.json";
import {ActingClip, getActingState} from "./CharacterActingTimeline";

export type CharacterOutfit3D =
  | "cowboy" | "chef" | "sailor" | "scientist" | "office"
  | "student" | "worker" | "pilot" | "captain" | "king";

export type CharacterExpression3D =
  | "neutral" | "serious" | "angry" | "happy" | "laugh"
  | "surprised" | "confused" | "thinking" | "confident" | "tired";

export type CharacterRigAction =
  | "idle" | "speaking" | "walk" | "run" | "sit" | "hold" | "use";

export type CharacterRigPose =
  | "neutral" | "speaking" | "explaining" | "pointing" | "thinking"
  | "arms_crossed" | "hands_on_hips" | "walking_left"
  | "walking_right" | "running" | "sitting"
  | "holding" | "writing" | "presenting";

export type CharacterHandPose = "dot" | "open" | "grip" | "fist" | "point" | "pinch";
export type CharacterPropHand = "left" | "right";

type PoseConfig = {
  root: [number, number, number];
  head: number;
  left_upper_arm: number;
  left_forearm: number;
  right_upper_arm: number;
  right_forearm: number;
  left_thigh: number;
  left_shin: number;
  right_thigh: number;
  right_shin: number;
};

const poses = poseLibrary as unknown as Record<string, PoseConfig>;
const ARTBOARD_SCALE = 3.55 / 1000;
const ARTBOARD_WIDTH = 600 * ARTBOARD_SCALE;
const ARTBOARD_HEIGHT = 3.55;
const INK = "#241326";
const SKIN = "#F5F0F4";

const ANCHOR = {
  head: [300, 350] as [number, number],
  leftShoulder: [232, 506] as [number, number],
  leftElbow: [202, 574] as [number, number],
  leftWrist: [214, 644] as [number, number],
  leftHip: [270, 690] as [number, number],
  leftKnee: [267, 817] as [number, number],
  leftAnkle: [266, 930] as [number, number],
  rightShoulder: [368, 506] as [number, number],
  rightElbow: [400, 574] as [number, number],
  rightWrist: [386, 644] as [number, number],
  rightHip: [330, 690] as [number, number],
  rightKnee: [333, 817] as [number, number],
  rightAnkle: [334, 930] as [number, number],
};

const OUTFIT_HATS: Record<CharacterOutfit3D, string | undefined> = {
  cowboy: "headwear/cowboy_hat",
  chef: "headwear/chef_hat",
  sailor: "headwear/sailor_cap",
  scientist: undefined,
  office: undefined,
  student: "headwear/beanie",
  worker: "headwear/hardhat",
  pilot: "headwear/aviator_helmet",
  captain: "headwear/captain_cap",
  king: "headwear/crown",
};

const OUTFIT_HAIR: Partial<Record<CharacterOutfit3D, string>> = {
  scientist: "hair/side_part",
  office: "hair/short",
  student: "hair/messy",
  worker: "hair/short",
  king: "hair/long",
};

const OUTFIT_FACIAL_HAIR: Partial<Record<CharacterOutfit3D, string>> = {
  cowboy: "facial_hair/full_mustache",
  captain: "facial_hair/thin_mustache",
  king: "facial_hair/full_beard",
};

const OUTFIT_COLOR: Record<CharacterOutfit3D, string> = {
  cowboy: "#A87952",
  chef: "#F5F0E6",
  sailor: "#F2EEE4",
  scientist: "#EEEAE1",
  office: "#344B70",
  student: "#208B82",
  worker: "#667044",
  pilot: "#A45A42",
  captain: "#243E70",
  king: "#784449",
};

const ACCESSORY_ASSETS: Record<string, string> = {
  glasses: "glasses/rectangular_glasses",
  round_glasses: "glasses/round_glasses",
  sunglasses: "glasses/sunglasses",
  pipe: "accessories/pipe",
  quill: "accessories/quill",
  goggles: "accessories/goggles",
  scarf: "accessories/scarf",
  tie: "accessories/tie",
  badge: "accessories/badge",
  headset: "accessories/headset",
  backpack: "accessories/backpack",
  medal: "accessories/medal",
  necklace: "accessories/necklace",
};

const ACCESSORY_ON_CHEST = new Set([
  "accessories/scarf", "accessories/tie", "accessories/badge",
  "accessories/medal", "accessories/necklace",
]);

const ACCESSORY_ON_HEAD = new Set([
  "glasses/rectangular_glasses", "glasses/round_glasses", "glasses/sunglasses",
  "accessories/pipe", "accessories/quill", "accessories/goggles", "accessories/headset",
]);

const EXPRESSION_KEY: Record<CharacterExpression3D, string> = {
  neutral: "neutral",
  serious: "serious",
  angry: "angry",
  happy: "happy",
  laugh: "laugh",
  surprised: "surprised",
  confused: "confused",
  thinking: "thinking",
  confident: "confident",
  tired: "tired",
};

const EXTRA_POSES: Record<"holding" | "writing" | "presenting", PoseConfig> = {
  holding: {
    root: [0, 0, 0], head: -0.015,
    left_upper_arm: -0.08, left_forearm: 0.1,
    right_upper_arm: 0.42, right_forearm: 0.48,
    left_thigh: 0, left_shin: 0, right_thigh: 0, right_shin: 0,
  },
  writing: {
    root: [0, 0, 0], head: 0.04,
    left_upper_arm: -0.08, left_forearm: 0.1,
    right_upper_arm: 0.52, right_forearm: 0.1,
    left_thigh: 0, left_shin: 0, right_thigh: 0, right_shin: 0,
  },
  presenting: {
    root: [0, 0, 0], head: 0,
    left_upper_arm: -0.45, left_forearm: -0.2,
    right_upper_arm: 0.72, right_forearm: -0.4,
    left_thigh: 0, left_shin: 0, right_thigh: 0, right_shin: 0,
  },
};

const toRoot = (anchor: [number, number]): [number, number, number] => [
  (anchor[0] - 300) * ARTBOARD_SCALE,
  (1000 - anchor[1]) * ARTBOARD_SCALE,
  0,
];

const between = (
  parent: [number, number],
  child: [number, number],
): [number, number, number] => [
  (child[0] - parent[0]) * ARTBOARD_SCALE,
  (parent[1] - child[1]) * ARTBOARD_SCALE,
  0,
];

type SvgArtLayerProps = {
  id: string;
  anchor?: [number, number];
  z?: number;
  order?: number;
};

const SvgArtLayer: React.FC<SvgArtLayerProps> = ({
  id,
  anchor,
  z = 0,
  order = 1,
}) => {
  const texture = useLoader(
    THREE.TextureLoader,
    staticFile(`assets/character-rig-v2/svg/${id}.svg`),
  ) as THREE.Texture;

  useMemo(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.anisotropy = 8;
    return texture;
  }, [texture]);

  const x = anchor ? (300 - anchor[0]) * ARTBOARD_SCALE : 0;
  const y = anchor ? (anchor[1] - 500) * ARTBOARD_SCALE : ARTBOARD_HEIGHT / 2;

  return (
    <mesh
      position={[x, y, z]}
      renderOrder={order}
      frustumCulled={false}
    >
      <planeGeometry args={[ARTBOARD_WIDTH, ARTBOARD_HEIGHT]} />
      <meshBasicMaterial
        map={texture}
        transparent
        alphaTest={0.025}
        depthWrite={false}
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  );
};

const JointPatch: React.FC<{color: string; radius?: number; z?: number}> = ({
  color,
  radius = 0.027,
  z = 0.14,
}) => (
  <group position={[0, 0, z]}>
    <mesh renderOrder={28}>
      <circleGeometry args={[radius, 20]} />
      <meshBasicMaterial color={INK} toneMapped={false} side={THREE.DoubleSide}/>
    </mesh>
    <mesh position={[0, 0, 0.002]} renderOrder={29}>
      <circleGeometry args={[radius * 0.68, 20]} />
      <meshBasicMaterial color={color} toneMapped={false} side={THREE.DoubleSide}/>
    </mesh>
  </group>
);

const getPose = (
  action: CharacterRigAction,
  pose: CharacterRigPose | undefined,
  frame: number,
): PoseConfig => {
  if (pose) return EXTRA_POSES[pose as keyof typeof EXTRA_POSES] ?? poses[pose] ?? poses.neutral;
  if (action === "hold") return EXTRA_POSES.holding;
  if (action === "use") return EXTRA_POSES.writing;
  if (action === "sit") return poses.sitting;
  if (action === "speaking") return poses.speaking;
  if (action === "walk" || action === "run") {
    const cycleFrames = action === "run" ? 8 : 12;
    const phase = (frame % cycleFrames) / cycleFrames * Math.PI * 2;
    const amplitude = action === "run" ? 0.92 : 0.52;
    const leg = Math.sin(phase) * amplitude;
    const recovery = Math.max(0, Math.sin(phase + Math.PI / 2));
    return {
      root: [0, action === "run" ? -0.035 * recovery : -0.012 * recovery, 0],
      head: Math.sin(phase) * (action === "run" ? 0.045 : 0.02),
      left_upper_arm: -leg * 0.82,
      left_forearm: Math.max(0, leg) * (action === "run" ? -0.55 : -0.18),
      right_upper_arm: leg * 0.82,
      right_forearm: Math.max(0, -leg) * (action === "run" ? 0.55 : 0.18),
      left_thigh: leg,
      left_shin: Math.max(0, -leg) * (action === "run" ? -0.85 : -0.42),
      right_thigh: -leg,
      right_shin: Math.max(0, leg) * (action === "run" ? 0.85 : 0.42),
    };
  }
  return poses.neutral;
};

type JointProps = {
  anchor: [number, number];
  parent?: [number, number];
  angle: number;
  children: ReactNode;
};

const RigJoint: React.FC<JointProps> = ({anchor, parent, angle, children}) => (
  <group
    position={parent ? between(parent, anchor) : toRoot(anchor)}
    rotation={[0, 0, -angle]}
  >
    {children}
  </group>
);

export type LayeredCharacterRig3DProps = {
  position?: [number, number, number];
  outfit?: CharacterOutfit3D;
  expression?: CharacterExpression3D;
  action?: CharacterRigAction;
  pose?: CharacterRigPose;
  accessory?: string;
  hat?: string;
  hair?: string;
  facialHair?: string;
  handPose?: CharacterHandPose;
  propHand?: CharacterPropHand;
  heldProp?: ReactNode;
  heldPropOffset?: [number, number, number];
  actingClip?: ActingClip;
  actingStartFrame?: number;
  actingDurationInFrames?: number;
  scale?: number;
  seed?: number;
};

export const LayeredCharacterRig3D: React.FC<LayeredCharacterRig3DProps> = ({
  position = [0, 0, 1.4],
  outfit = "cowboy",
  expression = "neutral",
  action = "idle",
  pose,
  accessory = "none",
  hat,
  hair,
  facialHair,
  handPose,
  propHand = "right",
  heldProp,
  heldPropOffset,
  actingClip,
  actingStartFrame = 0,
  actingDurationInFrames = 90,
  scale = 1,
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const camera = useThree((state) => state.camera);
  const yaw = Math.atan2(camera.position.x - position[0], camera.position.z - position[2]);
  const actingState = actingClip
    ? getActingState(actingClip, frame - actingStartFrame, actingDurationInFrames)
    : undefined;
  const baseMotion = getPose(action, pose, frame + seed);
  const motion: PoseConfig = actingState ? {
    root: [0, actingState.rootY, 0],
    head: actingState.head,
    left_upper_arm: actingState.left_upper_arm,
    left_forearm: actingState.left_forearm,
    right_upper_arm: actingState.right_upper_arm,
    right_forearm: actingState.right_forearm,
    left_thigh: actingState.left_thigh,
    left_shin: actingState.left_shin,
    right_thigh: actingState.right_thigh,
    right_shin: actingState.right_shin,
  } : baseMotion;
  const expressionKey = EXPRESSION_KEY[expression];
  const isTalking = action === "speaking" || actingClip === "talk";
  // A defined timeline value of 0 means closed; do not treat it as "missing".
  const mouthIsOpen = actingState
    ? actingState.mouthOpen > 0.45
    : Math.floor(frame / 4) % 2 === 0;
  const mouthKey = isTalking && mouthIsOpen ? "laugh" : expressionKey;

  const hatId = hat ?? OUTFIT_HATS[outfit];
  const hairId = hair ?? OUTFIT_HAIR[outfit];
  const facialHairId = facialHair ?? OUTFIT_FACIAL_HAIR[outfit];
  const accessoryId = accessory === "none" ? undefined : ACCESSORY_ASSETS[accessory];
  const resolvedHandPose: CharacterHandPose = handPose ?? (heldProp ? "grip" : "dot");
  const handId = (side: CharacterPropHand) => {
    const poseForSide = side === "left"
      ? (actingState?.leftHand ?? resolvedHandPose)
      : (actingState?.rightHand ?? resolvedHandPose);
    return poseForSide === "dot"
      ? `limbs/hand_${side}`
      : `limbs/hand_${poseForSide}_${side}`;
  };
  const shoeId = outfit === "office" || outfit === "scientist" || outfit === "king"
    ? "dress_shoe"
    : "boot";
  const rootBob = action === "walk" || action === "run"
    ? Math.abs(Math.sin((frame + seed) * (action === "run" ? Math.PI / 4 : Math.PI / 6))) * (action === "run" ? 0.045 : 0.018)
    : action === "idle" ? Math.sin((frame + seed) * 0.08) * 0.006 : 0;
  const sleeveColor = OUTFIT_COLOR[outfit];
  const resolvedPropOffset: [number, number, number] = actingState
    ? (propHand === "left"
      ? [-actingState.propOffset[0], actingState.propOffset[1], actingState.propOffset[2]]
      : actingState.propOffset)
    : (heldPropOffset
      ?? (propHand === "left" ? [-0.045, -0.105, 0.12] : [0.045, -0.105, 0.12]));
  const heldObjectScale = actingState?.propScale ?? 1;
  const bodyLean = actingState?.bodyLean ?? 0;

  const renderHand = (side: CharacterPropHand) => {
    const shoulder = side === "left" ? ANCHOR.leftShoulder : ANCHOR.rightShoulder;
    const elbow = side === "left" ? ANCHOR.leftElbow : ANCHOR.rightElbow;
    const wrist = side === "left" ? ANCHOR.leftWrist : ANCHOR.rightWrist;
    const upperAngle = side === "left" ? motion.left_upper_arm : motion.right_upper_arm;
    const lowerAngle = side === "left" ? motion.left_forearm : motion.right_forearm;
    const upperId = side === "left" ? "limbs/arm_upper_left" : "limbs/arm_upper_right";
    const lowerId = side === "left" ? "limbs/arm_lower_left" : "limbs/arm_lower_right";
    const upperSleeveId = `wardrobe/sleeves/${outfit}_${side}`;
    return (
      <RigJoint key={side} anchor={shoulder} angle={upperAngle}>
        <SvgArtLayer id={upperId} anchor={shoulder} z={0.035} order={12}/>
        <SvgArtLayer id={upperSleeveId} anchor={shoulder} z={0.045} order={13}/>
        <RigJoint anchor={elbow} parent={shoulder} angle={lowerAngle}>
          <SvgArtLayer id={lowerId} anchor={elbow} z={0.055} order={14}/>
          <JointPatch color={sleeveColor} radius={0.031} z={0.075}/>
          <RigJoint anchor={wrist} parent={elbow} angle={0}>
            {heldProp && propHand === side ? (
              <group position={resolvedPropOffset} scale={heldObjectScale}>
                {heldProp}
              </group>
            ) : null}
            <SvgArtLayer id={handId(side)} anchor={wrist} z={0.22} order={30}/>
          </RigJoint>
        </RigJoint>
      </RigJoint>
    );
  };

  return (
    <group position={[position[0], position[1] + rootBob + motion.root[1] * ARTBOARD_HEIGHT, position[2]]} rotation={[0, yaw, bodyLean]} scale={scale}>
      {/* Back silhouette and hair sit behind the torso. */}
      {accessoryId === "accessories/backpack" ? <SvgArtLayer id={accessoryId} z={0.005} order={1}/> : null}
      {hairId === "hair/long" ? <SvgArtLayer id={hairId} anchor={ANCHOR.head} z={0.012} order={2}/> : null}

      {/* Legs use nested hip, knee and ankle transforms. */}
      <RigJoint anchor={ANCHOR.leftHip} angle={motion.left_thigh}>
        <SvgArtLayer id="limbs/leg_upper_left" anchor={ANCHOR.leftHip} z={0.025} order={5}/>
        <RigJoint anchor={ANCHOR.leftKnee} parent={ANCHOR.leftHip} angle={motion.left_shin}>
          <SvgArtLayer id="limbs/leg_lower_left" anchor={ANCHOR.leftKnee} z={0.035} order={6}/>
          <JointPatch color={SKIN} radius={0.025} z={0.055}/>
          <RigJoint anchor={ANCHOR.leftAnkle} parent={ANCHOR.leftKnee} angle={0}>
            <SvgArtLayer id={`limbs/${shoeId}_left`} anchor={ANCHOR.leftAnkle} z={0.065} order={7}/>
          </RigJoint>
        </RigJoint>
      </RigJoint>
      <RigJoint anchor={ANCHOR.rightHip} angle={motion.right_thigh}>
        <SvgArtLayer id="limbs/leg_upper_right" anchor={ANCHOR.rightHip} z={0.025} order={5}/>
        <RigJoint anchor={ANCHOR.rightKnee} parent={ANCHOR.rightHip} angle={motion.right_shin}>
          <SvgArtLayer id="limbs/leg_lower_right" anchor={ANCHOR.rightKnee} z={0.035} order={6}/>
          <JointPatch color={SKIN} radius={0.025} z={0.055}/>
          <RigJoint anchor={ANCHOR.rightAnkle} parent={ANCHOR.rightKnee} angle={0}>
            <SvgArtLayer id={`limbs/${shoeId}_right`} anchor={ANCHOR.rightAnkle} z={0.065} order={7}/>
          </RigJoint>
        </RigJoint>
      </RigJoint>

      <SvgArtLayer id="base/pelvis_base" z={0.045} order={8}/>
      <SvgArtLayer id="base/neck" z={0.05} order={9}/>
      <SvgArtLayer id="base/torso_base" z={0.06} order={10}/>
      <SvgArtLayer id={`wardrobe/torso/${outfit}`} z={0.07} order={11}/>
      {accessoryId && ACCESSORY_ON_CHEST.has(accessoryId)
        ? <SvgArtLayer id={accessoryId} z={0.085} order={15}/>
        : null}

      {renderHand("left")}
      {renderHand("right")}

      {/* The head rotates as one group; facial parts remain independent SVG layers. */}
      <RigJoint anchor={ANCHOR.head} angle={motion.head}>
        <SvgArtLayer id="base/head_base" anchor={ANCHOR.head} z={0.09} order={20}/>
        {hairId && hairId !== "hair/long" ? <SvgArtLayer id={hairId} anchor={ANCHOR.head} z={0.10} order={21}/> : null}
        <SvgArtLayer
          id={`face/eyes/eyes_${expressionKey}`}
          anchor={[ANCHOR.head[0] + (actingState?.gaze ?? 0) * 18, ANCHOR.head[1]]}
          z={0.115}
          order={22}
        />
        <SvgArtLayer
          id={`face/brows/brows_${expressionKey}`}
          anchor={[ANCHOR.head[0] + (actingState?.gaze ?? 0) * 18, ANCHOR.head[1]]}
          z={0.12}
          order={23}
        />
        <SvgArtLayer id={`face/mouths/mouth_${mouthKey}`} anchor={ANCHOR.head} z={0.125} order={24}/>
        {facialHairId ? <SvgArtLayer id={facialHairId} anchor={ANCHOR.head} z={0.13} order={25}/> : null}
        {accessoryId && ACCESSORY_ON_HEAD.has(accessoryId)
          ? <SvgArtLayer id={accessoryId} anchor={ANCHOR.head} z={0.14} order={26}/>
          : null}
        {hatId ? <SvgArtLayer id={hatId} anchor={ANCHOR.head} z={0.15} order={27}/> : null}
      </RigJoint>
    </group>
  );
};
/**
 * Returns the world-space origin of a prop attached to a rig wrist.
 * This mirrors the nested shoulder/elbow/wrist transforms used by the rendered rig.
 * It is used to stage deterministic pickup and handover contact without guessed offsets.
 */
export const getRigPropAnchorWorldPosition = (input: {
  position: [number, number, number];
  cameraPosition: [number, number, number];
  hand: CharacterPropHand;
  frame: number;
  actingClip: ActingClip;
  actingStartFrame?: number;
  actingDurationInFrames?: number;
  action?: CharacterRigAction;
  seed?: number;
  scale?: number;
}): [number, number, number] => {
  const {
    position,
    cameraPosition,
    hand,
    frame,
    actingClip,
    actingStartFrame = 0,
    actingDurationInFrames = 90,
    action = "idle",
    seed = 1,
    scale = 1,
  } = input;
  const state = getActingState(
    actingClip,
    frame - actingStartFrame,
    actingDurationInFrames,
  );

  const shoulder = hand === "left" ? ANCHOR.leftShoulder : ANCHOR.rightShoulder;
  const elbow = hand === "left" ? ANCHOR.leftElbow : ANCHOR.rightElbow;
  const wrist = hand === "left" ? ANCHOR.leftWrist : ANCHOR.rightWrist;
  const upperAngle = hand === "left" ? state.left_upper_arm : state.right_upper_arm;
  const lowerAngle = hand === "left" ? state.left_forearm : state.right_forearm;
  const rawOffset = state.propOffset;
  const propOffset: [number, number, number] = hand === "left"
    ? [-rawOffset[0], rawOffset[1], rawOffset[2]]
    : rawOffset;

  const rotateZ = (
    vector: [number, number, number],
    angle: number,
  ): [number, number, number] => {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return [
      vector[0] * cos - vector[1] * sin,
      vector[0] * sin + vector[1] * cos,
      vector[2],
    ];
  };
  const add = (
    a: [number, number, number],
    b: [number, number, number],
  ): [number, number, number] => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

  const shoulderRoot = toRoot(shoulder);
  const elbowVector = between(shoulder, elbow);
  const wristVector = between(elbow, wrist);
  const upperRotatedElbow = rotateZ(elbowVector, -upperAngle);
  const combinedAngle = -(upperAngle + lowerAngle);
  const rotatedWrist = rotateZ(wristVector, combinedAngle);
  const rotatedPropOffset = rotateZ(propOffset, combinedAngle);
  let local = add(
    add(shoulderRoot, upperRotatedElbow),
    add(rotatedWrist, rotatedPropOffset),
  );
  local = rotateZ(local, state.bodyLean);

  const yaw = Math.atan2(
    cameraPosition[0] - position[0],
    cameraPosition[2] - position[2],
  );
  const cosYaw = Math.cos(yaw);
  const sinYaw = Math.sin(yaw);
  const rootBob = action === "walk" || action === "run"
    ? Math.abs(Math.sin((frame + seed) * (action === "run" ? Math.PI / 4 : Math.PI / 6)))
      * (action === "run" ? 0.045 : 0.018)
    : action === "idle" ? Math.sin((frame + seed) * 0.08) * 0.006 : 0;

  return [
    position[0] + (local[0] * cosYaw + local[2] * sinYaw) * scale,
    position[1] + rootBob + state.rootY * ARTBOARD_HEIGHT + local[1] * scale,
    position[2] + (-local[0] * sinYaw + local[2] * cosYaw) * scale,
  ];
};

