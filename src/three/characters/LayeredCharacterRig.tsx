import React, {CSSProperties, ReactNode} from "react";
import {useCurrentFrame} from "remotion";
import manifest from "./character-rig-v2/manifest.json";
import poseLibrary from "./character-rig-v2/poses.json";
import {CharacterLayer} from "./CharacterLayer";

export type CharacterOutfit =
  | "cowboy" | "chef" | "sailor" | "scientist" | "office"
  | "student" | "worker" | "pilot" | "captain" | "king";

export type CharacterExpression =
  | "neutral" | "serious" | "angry" | "happy" | "laugh"
  | "surprised" | "confused" | "thinking" | "confident" | "tired";

export type CharacterAction = "idle" | "speaking" | "walk" | "run" | "sit";

export type CharacterPose =
  | "neutral" | "speaking" | "explaining" | "pointing" | "thinking"
  | "arms_crossed" | "hands_on_hips" | "walking_left"
  | "walking_right" | "running" | "sitting";

export type CharacterAccessory =
  | "none" | "glasses" | "round_glasses" | "sunglasses"
  | "pipe" | "quill" | "goggles" | "scarf" | "tie"
  | "badge" | "headset" | "backpack" | "medal" | "necklace";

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

const poses = poseLibrary as Record<CharacterPose, PoseConfig>;

const ANCHORS = {
  head: [300, 350] as [number, number],
  leftShoulder: [232, 506] as [number, number],
  leftElbow: [202, 574] as [number, number],
  leftHip: [270, 690] as [number, number],
  leftKnee: [267, 817] as [number, number],
  leftAnkle: [266, 930] as [number, number],
  rightShoulder: [368, 506] as [number, number],
  rightElbow: [400, 574] as [number, number],
  rightHip: [330, 690] as [number, number],
  rightKnee: [333, 817] as [number, number],
  rightAnkle: [334, 930] as [number, number],
};

const OUTFIT_HATS: Record<CharacterOutfit, string | undefined> = {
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

const OUTFIT_HAIR: Partial<Record<CharacterOutfit, string>> = {
  scientist: "hair/side_part",
  office: "hair/short",
  student: "hair/messy",
  worker: "hair/short",
  king: "hair/long",
};

const OUTFIT_FACIAL_HAIR: Partial<Record<CharacterOutfit, string>> = {
  cowboy: "facial_hair/full_mustache",
  captain: "facial_hair/thin_mustache",
  king: "facial_hair/full_beard",
};

const ACCESSORY_ASSETS: Partial<Record<CharacterAccessory, string>> = {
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

const CHEST_ACCESSORIES = new Set([
  "accessories/scarf",
  "accessories/tie",
  "accessories/badge",
  "accessories/medal",
  "accessories/necklace",
]);

const HEAD_ACCESSORIES = new Set([
  "glasses/rectangular_glasses",
  "glasses/round_glasses",
  "glasses/sunglasses",
  "accessories/pipe",
  "accessories/quill",
  "accessories/goggles",
  "accessories/headset",
]);

const EXPRESSION_KEYS: Record<CharacterExpression, string> = {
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

type JointProps = {
  pivot: [number, number];
  rotation: number;
  children: ReactNode;
};

const Joint: React.FC<JointProps> = ({pivot, rotation, children}) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      transform: rotation === 0 ? undefined : `rotate(${rotation}rad)`,
      transformOrigin: `${pivot[0]}px ${pivot[1]}px`,
      pointerEvents: "none",
    }}
  >
    {children}
  </div>
);

export type LayeredCharacterRigProps = {
  outfit?: CharacterOutfit;
  expression?: CharacterExpression;
  action?: CharacterAction;
  pose?: CharacterPose;
  accessory?: CharacterAccessory;
  hat?: string;
  hair?: string;
  facialHair?: string;
  scale?: number;
  className?: string;
  style?: CSSProperties;
  seed?: number;
};

/**
 * Rigid cutout puppet assembled from original SVG layers.
 * All layers share one 600x1000 artboard. Nested joints let child segments
 * inherit parent rotation while keeping the face, outline and body language fixed.
 */
export const LayeredCharacterRig: React.FC<LayeredCharacterRigProps> = ({
  outfit = "cowboy",
  expression = "neutral",
  action = "idle",
  pose,
  accessory = "none",
  hat,
  hair,
  facialHair,
  scale = 1,
  className,
  style,
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const walkPose: CharacterPose = Math.floor(frame / 6 + seed) % 2 === 0
    ? "walking_left"
    : "walking_right";
  const resolvedPose: CharacterPose = pose
    ?? (action === "walk" ? walkPose
      : action === "run" ? "running"
        : action === "sit" ? "sitting"
          : action === "speaking" ? "speaking"
            : "neutral");
  const motion = poses[resolvedPose];
  const expressionKey = EXPRESSION_KEYS[expression];
  const mouthKey = action === "speaking" && Math.floor(frame / 4) % 2 === 0
    ? "happy"
    : expressionKey;
  const hatAsset = hat ?? OUTFIT_HATS[outfit];
  const hairAsset = hair ?? OUTFIT_HAIR[outfit];
  const facialHairAsset = facialHair ?? OUTFIT_FACIAL_HAIR[outfit];
  const accessoryAsset = accessory === "none" ? undefined : ACCESSORY_ASSETS[accessory];
  const rootY = -motion.root[1] * 1000 + (action === "idle" ? Math.sin((frame + seed) * 0.08) * 2 : 0);

  const layer = (id: string, zIndex: number) => (
    <CharacterLayer key={id} id={id} zIndex={zIndex}/>
  );

  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: 600,
        height: 1000,
        flex: "0 0 auto",
        overflow: "visible",
        transform: `scale(${scale})`,
        transformOrigin: "50% 100%",
        ...style,
      }}
    >
      <div style={{position: "absolute", inset: 0, transform: `translateY(${rootY}px)`}}>
        {/* Back accessories and long hair sit behind the body. */}
        {accessoryAsset === "accessories/backpack" ? layer(accessoryAsset, 1) : null}
        {hairAsset === "hair/long" ? layer(hairAsset, 2) : null}

        {/* Legs and feet: nested joints keep the ankle attached to the shin. */}
        <Joint pivot={ANCHORS.leftHip} rotation={motion.left_thigh}>
          {layer("limbs/leg_upper_left", 5)}
          <Joint pivot={ANCHORS.leftKnee} rotation={motion.left_shin}>
            {layer("limbs/leg_lower_left", 6)}
            <Joint pivot={ANCHORS.leftAnkle} rotation={0}>
              {layer("limbs/boot_left", 7)}
            </Joint>
          </Joint>
        </Joint>
        <Joint pivot={ANCHORS.rightHip} rotation={motion.right_thigh}>
          {layer("limbs/leg_upper_right", 5)}
          <Joint pivot={ANCHORS.rightKnee} rotation={motion.right_shin}>
            {layer("limbs/leg_lower_right", 6)}
            <Joint pivot={ANCHORS.rightAnkle} rotation={0}>
              {layer("limbs/boot_right", 7)}
            </Joint>
          </Joint>
        </Joint>

        {layer("base/pelvis_base", 8)}
        {layer("base/neck", 9)}
        {layer("base/torso_base", 10)}
        {layer(`wardrobe/torso/${outfit}`, 11)}
        {accessoryAsset && CHEST_ACCESSORIES.has(accessoryAsset) ? layer(accessoryAsset, 12) : null}

        {/* Arms are split into upper/lower pieces with matching wardrobe sleeves. */}
        <Joint pivot={ANCHORS.leftShoulder} rotation={motion.left_upper_arm}>
          {layer("limbs/arm_upper_left", 13)}
          {layer(`wardrobe/sleeves/${outfit}_left`, 14)}
          <Joint pivot={ANCHORS.leftElbow} rotation={motion.left_forearm}>
            {layer("limbs/arm_lower_left", 15)}
            {layer("limbs/hand_left", 16)}
          </Joint>
        </Joint>
        <Joint pivot={ANCHORS.rightShoulder} rotation={motion.right_upper_arm}>
          {layer("limbs/arm_upper_right", 13)}
          {layer(`wardrobe/sleeves/${outfit}_right`, 14)}
          <Joint pivot={ANCHORS.rightElbow} rotation={motion.right_forearm}>
            {layer("limbs/arm_lower_right", 15)}
            {layer("limbs/hand_right", 16)}
          </Joint>
        </Joint>

        {/* Head, face and headwear rotate together as a single illustrated unit. */}
        <Joint pivot={ANCHORS.head} rotation={motion.head}>
          {layer("base/head_base", 20)}
          {hairAsset && hairAsset !== "hair/long" ? layer(hairAsset, 21) : null}
          {layer(`face/eyes/eyes_${expressionKey}`, 22)}
          {layer(`face/brows/brows_${expressionKey}`, 23)}
          {layer(`face/mouths/mouth_${mouthKey}`, 24)}
          {facialHairAsset ? layer(facialHairAsset, 25) : null}
          {accessoryAsset && HEAD_ACCESSORIES.has(accessoryAsset) ? layer(accessoryAsset, 26) : null}
          {hatAsset ? layer(hatAsset, 27) : null}
        </Joint>
      </div>
    </div>
  );
};
