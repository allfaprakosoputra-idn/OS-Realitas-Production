import React, {useMemo} from "react";
import * as THREE from "three";
import {useCurrentFrame} from "remotion";
import {
  drawWesternCartoon,
  WesternAction,
  WesternExpression,
  WesternHat,
  WesternRole,
} from "../characters/paintWesternCartoon";

export type WesternCartoonCharacterProps = {
  position?: [number, number, number];
  cameraPosition?: [number, number, number];
  role?: WesternRole;
  action?: WesternAction;
  expression?: WesternExpression;
  hat?: WesternHat;
  moustache?: boolean;
  holster?: boolean;
  scale?: number;
  seed?: number;
};

const WIDTH = 600;
const HEIGHT = 1000;
const PLANE_HEIGHT = 3.55;
const PLANE_WIDTH = (WIDTH / HEIGHT) * PLANE_HEIGHT;

const createShadowTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not create character contact shadow");
  const gradient = ctx.createRadialGradient(128, 64, 4, 128, 64, 120);
  gradient.addColorStop(0, "rgba(40, 28, 22, 0.32)");
  gradient.addColorStop(0.55, "rgba(40, 28, 22, 0.15)");
  gradient.addColorStop(1, "rgba(40, 28, 22, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
};

/** Flat 2D ink character as a camera-facing card inside the fully 3D world. */
export const WesternCartoonCharacter: React.FC<WesternCartoonCharacterProps> = ({
  position = [0, 0, 1.45],
  cameraPosition = [0, 3.2, 10.2],
  role = "cowboy",
  action = "idle",
  expression = "deadpan",
  hat,
  moustache,
  holster,
  scale = 1,
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const canvas = useMemo(() => {
    const element = document.createElement("canvas");
    element.width = WIDTH;
    element.height = HEIGHT;
    return element;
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
  const shadow = useMemo(createShadowTexture, []);

  drawWesternCartoon(canvas, {
    frame,
    role,
    action,
    expression,
    hat,
    moustache,
    holster,
    seed,
  });
  texture.needsUpdate = true;

  const yaw = Math.atan2(
    cameraPosition[0] - position[0],
    cameraPosition[2] - position[2],
  );

  return (
    <group position={position} rotation={[0, yaw, 0]} scale={scale}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.018, 0.075]}>
        <planeGeometry args={[1.55, 0.64]} />
        <meshBasicMaterial map={shadow} transparent opacity={0.88} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, PLANE_HEIGHT / 2, 0]} renderOrder={2}>
        <planeGeometry args={[PLANE_WIDTH, PLANE_HEIGHT]} />
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.04}
          side={THREE.DoubleSide}
          depthWrite
          toneMapped={false}
        />
      </mesh>
    </group>
  );
};
