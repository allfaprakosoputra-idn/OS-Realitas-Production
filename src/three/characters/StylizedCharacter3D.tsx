import React, {ReactNode} from "react";
import {useCurrentFrame} from "remotion";

export type Character3DRole =
  | "chef"
  | "captain"
  | "sailor"
  | "casino-player"
  | "companion"
  | "analyst"
  | "generic";
export type Character3DAction = "idle" | "walk" | "run" | "point" | "react" | "sit";
export type Character3DExpression = "neutral" | "happy" | "angry" | "shock" | "sad" | "laugh" | "thinking";
export type Character3DHat = "none" | "chef" | "captain" | "sailor" | "pirate" | "cap" | "beanie";
export type Character3DPose = "neutral" | "arms-crossed" | "hands-on-hips" | "presenting" | "thinking";

type Palette = {
  skin: string;
  hair: string;
  shirt: string;
  pants: string;
  accent: string;
  shoes: string;
  eyes: string;
};

const ROLE_PALETTES: Record<Character3DRole, Palette> = {
  chef: {
    skin: "#f4d2b6", hair: "#49372e", shirt: "#f8f4e9", pants: "#3b3b42",
    accent: "#cf9c3c", shoes: "#29232a", eyes: "#241c20",
  },
  captain: {
    skin: "#e7b98f", hair: "#3a2927", shirt: "#253f67", pants: "#26364f",
    accent: "#d9ab4b", shoes: "#2b2222", eyes: "#241c20",
  },
  sailor: {
    skin: "#e8c29f", hair: "#43342d", shirt: "#f3eee2", pants: "#334f83",
    accent: "#d44736", shoes: "#2a2422", eyes: "#241c20",
  },
  "casino-player": {
    skin: "#f1c9a5", hair: "#32272b", shirt: "#0e8c78", pants: "#332d35",
    accent: "#edc44f", shoes: "#2a2422", eyes: "#241c20",
  },
  companion: {
    skin: "#e8be9d", hair: "#342a2a", shirt: "#e7e0d7", pants: "#3e3540",
    accent: "#c84435", shoes: "#29232a", eyes: "#241c20",
  },
  analyst: {
    skin: "#ecd0b6", hair: "#241f21", shirt: "#354b68", pants: "#283141",
    accent: "#d8b96d", shoes: "#26252b", eyes: "#241c20",
  },
  generic: {
    skin: "#f0c8a3", hair: "#47332d", shirt: "#e8e1d4", pants: "#41414a",
    accent: "#d5a745", shoes: "#29232a", eyes: "#241c20",
  },
};

type Props = {
  role?: Character3DRole;
  action?: Character3DAction;
  expression?: Character3DExpression;
  hat?: Character3DHat;
  pose?: Character3DPose;
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
  frameOffset?: number;
  variant?: number;
  palette?: Partial<Palette>;
  heldProp?: ReactNode;
  propHand?: "left" | "right";
  name?: string;
};

/** A real, rounded 3D character rig. Every moving joint is derived from Remotion's frame. */
export const StylizedCharacter3D: React.FC<Props> = ({
  role = "generic",
  action = "idle",
  expression = "neutral",
  hat,
  pose = "neutral",
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
  frameOffset = 0,
  variant = 0,
  palette,
  heldProp,
  propHand = "right",
}) => {
  const frame = useCurrentFrame() + frameOffset;
  const base = ROLE_PALETTES[role];
  const colors = {...base, ...palette};
  const resolvedHat = hat ?? (role === "chef" ? "chef" : role === "captain" ? "captain" : role === "sailor" ? "sailor" : role === "casino-player" ? "cap" : "none");

  const moving = action === "walk" || action === "run";
  const gaitSpeed = action === "run" ? 0.48 : 0.27;
  const gait = frame * gaitSpeed + variant * 0.72;
  const stride = moving ? Math.sin(gait) : 0;
  const bodyBob = moving
    ? (action === "run" ? 0.09 : 0.045) * (0.5 + 0.5 * Math.sin(gait * 2))
    : action === "react" ? 0.025 * Math.sin(frame * 0.22) : 0;
  const bodyLean = action === "run" ? -0.13 : action === "walk" ? -0.035 * stride : 0;
  const seated = action === "sit";
  const bodyY = seated ? 0.93 : 1.12 + bodyBob;
  const armSwing = moving ? stride * (action === "run" ? 0.78 : 0.48) : 0;

  const leftArmAngle = pose === "arms-crossed"
    ? -1.12
    : pose === "hands-on-hips"
      ? -1.26
      : pose === "thinking"
        ? -2.15
        : action === "point"
          ? -0.05
          : action === "react"
            ? -2.18
            : -armSwing;
  const rightArmAngle = pose === "arms-crossed"
    ? 1.12
    : pose === "hands-on-hips"
      ? 1.26
      : pose === "presenting"
        ? 1.72
        : pose === "thinking"
          ? 1.65
          : action === "point"
            ? 1.8
            : action === "react"
              ? 2.18
              : armSwing;

  const legSwing = seated ? 0 : stride * (action === "run" ? 0.72 : 0.48);
  const leftLegAngle = seated ? -0.9 : legSwing;
  const rightLegAngle = seated ? -0.9 : -legSwing;
  const mouthScale: [number, number, number] =
    expression === "shock" ? [0.085, 0.12, 0.032]
      : expression === "laugh" ? [0.14, 0.095, 0.03]
      : expression === "happy" ? [0.105, 0.045, 0.028]
      : expression === "sad" ? [0.07, 0.025, 0.026]
      : expression === "angry" ? [0.08, 0.024, 0.028]
      : [0.07, 0.018, 0.026];

  const bone = (radius = 0.075, length = 0.34) => (
    <capsuleGeometry args={[radius, length, 4, 10]} />
  );

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <group position={[0, 0.015, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} receiveShadow>
          <circleGeometry args={[0.48, 24]} />
          <meshBasicMaterial color="#15202b" transparent opacity={0.18} depthWrite={false} />
        </mesh>
      </group>

      <group position={[0, bodyY, 0]} rotation={[bodyLean, 0, 0]}>
        {/* Neck and torso */}
        <mesh position={[0, 0.47, 0]} castShadow>
          <cylinderGeometry args={[0.13, 0.14, 0.22, 16]} />
          <meshStandardMaterial color={colors.skin} roughness={0.78} />
        </mesh>
        <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
          <sphereGeometry args={[1, 24, 20]} />
          <meshStandardMaterial color={colors.shirt} roughness={0.82} />
          <group scale={[0.39, 0.48, 0.29]} />
        </mesh>
        <mesh position={[0, 0.06, 0]} scale={[0.39, 0.48, 0.29]} castShadow receiveShadow>
          <sphereGeometry args={[1, 24, 20]} />
          <meshStandardMaterial color={colors.shirt} roughness={0.82} />
        </mesh>

        {/* Outfit details are actual meshes, not painted overlays. */}
        {role === "chef" ? (
          <>
            <mesh position={[0, 0.02, 0.294]} castShadow>
              <boxGeometry args={[0.34, 0.44, 0.025]} />
              <meshStandardMaterial color="#fffdf5" roughness={0.84} />
            </mesh>
            {[0.22, 0.1, -0.02, -0.14].map((y) => (
              <mesh key={y} position={[0.04, y, 0.318]}>
                <sphereGeometry args={[0.018, 8, 8]} />
                <meshStandardMaterial color={colors.accent} metalness={0.45} roughness={0.42} />
              </mesh>
            ))}
          </>
        ) : role === "captain" || role === "sailor" ? (
          <>
            <mesh position={[0, 0.29, 0.27]} rotation={[0, 0, 0.28]} castShadow>
              <coneGeometry args={[0.14, 0.32, 3]} />
              <meshStandardMaterial color="#f1e5cf" roughness={0.8} />
            </mesh>
            <mesh position={[0, -0.08, 0.296]}>
              <boxGeometry args={[0.58, 0.09, 0.025]} />
              <meshStandardMaterial color={colors.accent} metalness={0.35} roughness={0.5} />
            </mesh>
          </>
        ) : role === "casino-player" ? (
          <mesh position={[0, 0.05, 0.298]}>
            <boxGeometry args={[0.1, 0.48, 0.022]} />
            <meshStandardMaterial color={colors.accent} roughness={0.66} />
          </mesh>
        ) : (
          <mesh position={[0, 0.2, 0.296]}>
            <boxGeometry args={[0.15, 0.16, 0.022]} />
            <meshStandardMaterial color={colors.accent} roughness={0.72} />
          </mesh>
        )}

        {/* Pelvis and trousers */}
        <mesh position={[0, -0.32, 0]} scale={[0.33, 0.2, 0.25]} castShadow>
          <sphereGeometry args={[1, 18, 14]} />
          <meshStandardMaterial color={colors.pants} roughness={0.87} />
        </mesh>

        {/* Left articulated leg */}
        <group position={[-0.16, -0.31, 0]} rotation={[0, 0, leftLegAngle]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            {bone(0.095, 0.27)}
            <meshStandardMaterial color={colors.pants} roughness={0.9} />
          </mesh>
          <group position={[0, -0.36, 0]} rotation={[0, 0, seated ? 1.12 : Math.max(0, -stride) * 0.26]}>
            <mesh position={[0, -0.17, 0]} castShadow>
              {bone(0.075, 0.28)}
              <meshStandardMaterial color={colors.pants} roughness={0.9} />
            </mesh>
            <mesh position={[-0.015, -0.34, 0.075]} castShadow>
              <boxGeometry args={[0.19, 0.105, 0.32]} />
              <meshStandardMaterial color={colors.shoes} roughness={0.74} />
            </mesh>
          </group>
        </group>

        {/* Right articulated leg */}
        <group position={[0.16, -0.31, 0]} rotation={[0, 0, rightLegAngle]}>
          <mesh position={[0, -0.18, 0]} castShadow>
            {bone(0.095, 0.27)}
            <meshStandardMaterial color={colors.pants} roughness={0.9} />
          </mesh>
          <group position={[0, -0.36, 0]} rotation={[0, 0, seated ? 1.12 : Math.max(0, stride) * 0.26]}>
            <mesh position={[0, -0.17, 0]} castShadow>
              {bone(0.075, 0.28)}
              <meshStandardMaterial color={colors.pants} roughness={0.9} />
            </mesh>
            <mesh position={[0.015, -0.34, 0.075]} castShadow>
              <boxGeometry args={[0.19, 0.105, 0.32]} />
              <meshStandardMaterial color={colors.shoes} roughness={0.74} />
            </mesh>
          </group>
        </group>

        {/* Left articulated arm */}
        <group position={[-0.34, 0.3, 0]} rotation={[0, 0, leftArmAngle]}>
          <mesh position={[0, -0.17, 0]} castShadow>
            {bone(0.085, 0.22)}
            <meshStandardMaterial color={colors.shirt} roughness={0.84} />
          </mesh>
          <group position={[0, -0.34, 0]} rotation={[0, 0, pose === "arms-crossed" ? 1.35 : 0.12]}>
            <mesh position={[0, -0.15, 0]} castShadow>
              {bone(0.068, 0.23)}
              <meshStandardMaterial color={colors.shirt} roughness={0.84} />
            </mesh>
            <mesh position={[0, -0.29, 0.015]} castShadow>
              <sphereGeometry args={[0.095, 14, 12]} />
              <meshStandardMaterial color={colors.skin} roughness={0.78} />
            </mesh>
            {heldProp && propHand === "left" ? (
              <group position={[0, -0.36, 0.1]}>{heldProp}</group>
            ) : null}
          </group>
        </group>

        {/* Right articulated arm */}
        <group position={[0.34, 0.3, 0]} rotation={[0, 0, rightArmAngle]}>
          <mesh position={[0, -0.17, 0]} castShadow>
            {bone(0.085, 0.22)}
            <meshStandardMaterial color={colors.shirt} roughness={0.84} />
          </mesh>
          <group position={[0, -0.34, 0]} rotation={[0, 0, pose === "arms-crossed" ? -1.35 : -0.12]}>
            <mesh position={[0, -0.15, 0]} castShadow>
              {bone(0.068, 0.23)}
              <meshStandardMaterial color={colors.shirt} roughness={0.84} />
            </mesh>
            <mesh position={[0, -0.29, 0.015]} castShadow>
              <sphereGeometry args={[0.095, 14, 12]} />
              <meshStandardMaterial color={colors.skin} roughness={0.78} />
            </mesh>
            {heldProp && propHand === "right" ? (
              <group position={[0, -0.36, 0.1]}>{heldProp}</group>
            ) : null}
          </group>
        </group>

        {/* Oversized head with 3D facial features */}
        <group position={[0, 0.84, 0.015]} rotation={[expression === "thinking" ? 0.09 : 0, 0, expression === "sad" ? -0.08 : 0]}>
          {resolvedHat === "none" ? (
            <mesh position={[0, 0.37, -0.025]} scale={[0.49, 0.26, 0.46]} castShadow>
              <sphereGeometry args={[1, 24, 18]} />
              <meshStandardMaterial color={colors.hair} roughness={0.9} />
            </mesh>
          ) : null}
          <mesh scale={[0.55, 0.61, 0.48]} castShadow receiveShadow>
            <sphereGeometry args={[1, 32, 24]} />
            <meshStandardMaterial color={colors.skin} roughness={0.82} />
          </mesh>
          {/* ears */}
          <mesh position={[-0.53, -0.02, 0]} scale={[0.11, 0.16, 0.1]}>
            <sphereGeometry args={[1, 14, 12]} />
            <meshStandardMaterial color={colors.skin} roughness={0.82} />
          </mesh>
          <mesh position={[0.53, -0.02, 0]} scale={[0.11, 0.16, 0.1]}>
            <sphereGeometry args={[1, 14, 12]} />
            <meshStandardMaterial color={colors.skin} roughness={0.82} />
          </mesh>

          {/* eyebrows */}
          <mesh position={[-0.19, 0.105, 0.424]} rotation={[0, 0, expression === "angry" ? -0.24 : 0.08]}>
            <capsuleGeometry args={[0.026, 0.12, 3, 8]} />
            <meshStandardMaterial color={colors.hair} roughness={0.9} />
          </mesh>
          <mesh position={[0.19, 0.105, 0.424]} rotation={[0, 0, expression === "angry" ? 0.24 : -0.08]}>
            <capsuleGeometry args={[0.026, 0.12, 3, 8]} />
            <meshStandardMaterial color={colors.hair} roughness={0.9} />
          </mesh>

          {/* eyes and pupils */}
          {[-0.18, 0.18].map((x) => (
            <group key={x} position={[x, 0.015, 0.436]}>
              <mesh scale={[0.075, expression === "happy" ? 0.035 : 0.09, 0.035]}>
                <sphereGeometry args={[1, 16, 12]} />
                <meshStandardMaterial color="#fffdf8" roughness={0.58} />
              </mesh>
              <mesh position={[0, -0.005, 0.027]} scale={[0.036, 0.056, 0.026]}>
                <sphereGeometry args={[1, 12, 10]} />
                <meshStandardMaterial color={colors.eyes} roughness={0.65} />
              </mesh>
            </group>
          ))}

          {/* mouth shape changes with the acting cue */}
          <mesh position={[0, -0.19, 0.456]} scale={mouthScale} castShadow={false}>
            <sphereGeometry args={[1, 16, 12]} />
            <meshStandardMaterial color="#4b2026" roughness={0.92} />
          </mesh>
          {expression === "laugh" || expression === "shock" ? (
            <mesh position={[0, -0.225, 0.481]} scale={[0.058, 0.018, 0.012]}>
              <sphereGeometry args={[1, 12, 8]} />
              <meshStandardMaterial color="#e87f87" roughness={0.8} />
            </mesh>
          ) : null}

          {/* role-specific 3D headwear */}
          {resolvedHat === "chef" ? (
            <group position={[0, 0.57, 0]}>
              <mesh position={[0, 0.02, 0]} scale={[0.38, 0.09, 0.33]} castShadow>
                <cylinderGeometry args={[0.32, 0.36, 0.14, 20]} />
                <meshStandardMaterial color="#fffdf5" roughness={0.86} />
              </mesh>
              <mesh position={[0, 0.24, 0]} scale={[0.33, 0.27, 0.29]} castShadow>
                <sphereGeometry args={[1, 18, 14]} />
                <meshStandardMaterial color="#fffdf5" roughness={0.9} />
              </mesh>
              <mesh position={[-0.18, 0.19, 0]} scale={[0.16, 0.22, 0.22]}>
                <sphereGeometry args={[1, 14, 12]} />
                <meshStandardMaterial color="#fffdf5" roughness={0.9} />
              </mesh>
              <mesh position={[0.18, 0.19, 0]} scale={[0.16, 0.22, 0.22]}>
                <sphereGeometry args={[1, 14, 12]} />
                <meshStandardMaterial color="#fffdf5" roughness={0.9} />
              </mesh>
            </group>
          ) : resolvedHat === "captain" || resolvedHat === "sailor" ? (
            <group position={[0, 0.56, 0]}>
              <mesh position={[0, 0.02, 0]} rotation={[0, 0, 0]} castShadow>
                <cylinderGeometry args={[0.38, 0.3, 0.16, 20]} />
                <meshStandardMaterial color={resolvedHat === "captain" ? "#203b68" : "#263e6a"} roughness={0.78} />
              </mesh>
              <mesh position={[0, 0.13, -0.03]} scale={[0.3, 0.13, 0.29]}>
                <sphereGeometry args={[1, 18, 12]} />
                <meshStandardMaterial color="#203b68" roughness={0.78} />
              </mesh>
              <mesh position={[0, 0.105, 0.28]}>
                <sphereGeometry args={[0.055, 12, 10]} />
                <meshStandardMaterial color={colors.accent} metalness={0.45} roughness={0.5} />
              </mesh>
              <mesh position={[0, -0.07, 0.28]} scale={[0.22, 0.035, 0.035]}>
                <sphereGeometry args={[1, 12, 8]} />
                <meshStandardMaterial color="#df4538" roughness={0.7} />
              </mesh>
            </group>
          ) : resolvedHat === "pirate" ? (
            <group position={[0, 0.56, 0]}>
              <mesh position={[0, 0.08, 0]} scale={[0.55, 0.08, 0.36]} castShadow>
                <sphereGeometry args={[1, 16, 10]} />
                <meshStandardMaterial color="#211f27" roughness={0.92} />
              </mesh>
              <mesh position={[0, 0.2, 0]} scale={[0.37, 0.18, 0.3]}>
                <sphereGeometry args={[1, 16, 10]} />
                <meshStandardMaterial color="#211f27" roughness={0.92} />
              </mesh>
              <mesh position={[0, 0.14, 0.31]}>
                <sphereGeometry args={[0.075, 12, 10]} />
                <meshStandardMaterial color="#f4e7ce" roughness={0.8} />
              </mesh>
            </group>
          ) : resolvedHat === "cap" ? (
            <group position={[0, 0.54, 0]}>
              <mesh position={[0, 0.05, 0]} scale={[0.42, 0.2, 0.38]} castShadow>
                <sphereGeometry args={[1, 18, 12]} />
                <meshStandardMaterial color={colors.accent} roughness={0.8} />
              </mesh>
              <mesh position={[0, -0.06, 0.3]} scale={[0.32, 0.035, 0.2]}>
                <sphereGeometry args={[1, 16, 10]} />
                <meshStandardMaterial color={colors.accent} roughness={0.8} />
              </mesh>
            </group>
          ) : resolvedHat === "beanie" ? (
            <mesh position={[0, 0.53, -0.02]} scale={[0.42, 0.24, 0.39]} castShadow>
              <sphereGeometry args={[1, 18, 14]} />
              <meshStandardMaterial color={colors.accent} roughness={0.95} />
            </mesh>
          ) : null}
        </group>
      </group>
    </group>
  );
};
