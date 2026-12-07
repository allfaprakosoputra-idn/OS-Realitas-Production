import React, {ReactNode, useMemo} from "react";
import * as THREE from "three";
import {useCurrentFrame} from "remotion";
import {
  CharacterAccessory,
  CharacterAction,
  CharacterExpression,
  CharacterHair,
  CharacterHat,
  CharacterPose,
  CharacterPreset,
  drawIllustratedCharacter,
  Wardrobe,
} from "../characters/paintIllustratedCharacter";

export type IllustratedCharacter2DProps = {
  position?: [number, number, number];
  cameraPosition?: [number, number, number];
  preset?: CharacterPreset;
  wardrobe?: Wardrobe;
  expression?: CharacterExpression;
  action?: CharacterAction;
  pose?: CharacterPose;
  hat?: CharacterHat;
  hair?: CharacterHair;
  facialHair?: "none" | "mustache" | "beard" | "stubble";
  accessory?: CharacterAccessory;
  skinColor?: string;
  hairColor?: string;
  outfitColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  pantsColor?: string;
  shoeColor?: string;
  outlineColor?: string;
  outlineWidth?: number;
  scale?: number;
  seed?: number;
  heldProp?: ReactNode;
  heldPropOffset?: [number, number, number];
};

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 1000;
const PLANE_HEIGHT = 3.55;
const PLANE_WIDTH = (CANVAS_WIDTH / CANVAS_HEIGHT) * PLANE_HEIGHT;

const makeContactShadow = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not create contact-shadow texture");
  const gradient = ctx.createRadialGradient(128, 64, 3, 128, 64, 120);
  gradient.addColorStop(0, "rgba(32, 25, 32, 0.32)");
  gradient.addColorStop(0.55, "rgba(32, 25, 32, 0.14)");
  gradient.addColorStop(1, "rgba(32, 25, 32, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
};

/**
 * The fixed OS.Realitas 2D character language as a camera-facing sprite.
 * Wardrobe, headwear, expression and accessories are configurable layers;
 * the head/face/outline/body proportions remain locked.
 */
export const IllustratedCharacter2D: React.FC<IllustratedCharacter2DProps> = ({
  position = [0, 0, 1.45],
  cameraPosition = [0, 3.1, 9.5],
  preset = "generic",
  wardrobe,
  expression = "deadpan",
  action = "idle",
  pose = "neutral",
  hat,
  hair,
  facialHair,
  accessory = "none",
  skinColor,
  hairColor,
  outfitColor,
  secondaryColor,
  accentColor,
  pantsColor,
  shoeColor,
  outlineColor,
  outlineWidth,
  scale = 1,
  seed = 1,
  heldProp,
  heldPropOffset,
}) => {
  const frame = useCurrentFrame();
  const canvas = useMemo(() => {
    const node = document.createElement("canvas");
    node.width = CANVAS_WIDTH;
    node.height = CANVAS_HEIGHT;
    return node;
  }, []);
  const texture = useMemo(() => {
    const value = new THREE.CanvasTexture(canvas);
    value.colorSpace = THREE.SRGBColorSpace;
    value.generateMipmaps = true;
    value.minFilter = THREE.LinearMipmapLinearFilter;
    value.magFilter = THREE.LinearFilter;
    value.anisotropy = 4;
    return value;
  }, [canvas]);
  const shadow = useMemo(makeContactShadow, []);

  drawIllustratedCharacter(canvas, {
    frame,
    preset,
    wardrobe,
    expression,
    action,
    pose,
    hat,
    hair,
    facialHair,
    accessory,
    skinColor,
    hairColor,
    outfitColor,
    secondaryColor,
    accentColor,
    pantsColor,
    shoeColor,
    outlineColor,
    outlineWidth,
    seed,
  });
  texture.needsUpdate = true;

  const yaw = Math.atan2(
    cameraPosition[0] - position[0],
    cameraPosition[2] - position[2],
  );

  return (
    <group position={position} rotation={[0, yaw, 0]} scale={scale}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.018, 0.07]}>
        <planeGeometry args={[1.5, 0.62]} />
        <meshBasicMaterial
          map={shadow}
          transparent
          opacity={0.86}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      {heldProp ? (
        <group position={heldPropOffset ?? [0.62, 1.45, 0.14]}>
          {heldProp}
        </group>
      ) : null}
      <mesh position={[0, PLANE_HEIGHT / 2, 0]} renderOrder={2}>
        <planeGeometry args={[PLANE_WIDTH, PLANE_HEIGHT]} />
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.035}
          side={THREE.DoubleSide}
          depthWrite
          toneMapped={false}
        />
      </mesh>
    </group>
  );
};
