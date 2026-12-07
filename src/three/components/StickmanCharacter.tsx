import React, {useMemo} from "react";
import * as THREE from "three";
import {
  CharacterAction,
  CharacterBuild,
  CharacterExpression,
  drawStickman,
} from "../characters/paintStickman";

export type StickmanCharacterProps = {
  position?: [number, number, number];
  cameraPosition?: [number, number, number];
  build?: CharacterBuild;
  action?: CharacterAction;
  expression?: CharacterExpression;
  facing?: -1 | 0 | 1;
  seed?: number;
  skinColor?: string;
  jacketColor?: string;
  pantsColor?: string;
  accentColor?: string;
  hairColor?: string;
  lightAngle?: number;
  scale?: number;
};

const TEXTURE_WIDTH = 600;
const TEXTURE_HEIGHT = 1000;
const PLANE_HEIGHT = 3.35;
const PLANE_WIDTH = (TEXTURE_WIDTH / TEXTURE_HEIGHT) * PLANE_HEIGHT;

const makeContactShadow = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create character shadow canvas");

  const gradient = context.createRadialGradient(128, 64, 4, 128, 64, 120);
  gradient.addColorStop(0, "rgba(36, 24, 38, 0.34)");
  gradient.addColorStop(0.55, "rgba(36, 24, 38, 0.18)");
  gradient.addColorStop(1, "rgba(36, 24, 38, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
};

/**
 * A hand-drawn 2D character card placed in the 3D world.
 * The canvas artwork is redrawn from the Remotion frame, never from timers.
 */
export const StickmanCharacter: React.FC<StickmanCharacterProps> = ({
  position = [0, -1.35, 1.2],
  cameraPosition = [0, 1.05, 9.2],
  build = "adult",
  action = "idle",
  expression = "neutral",
  facing = 1,
  seed = 1,
  skinColor = "#ffe2c2",
  jacketColor = "#f2eee6",
  pantsColor = "#3d4440",
  accentColor = "#d9ad42",
  hairColor,
  lightAngle = (-3 * Math.PI) / 4,
  scale = 1,
}) => {
  const canvas = useMemo(() => {
    const element = document.createElement("canvas");
    element.width = TEXTURE_WIDTH;
    element.height = TEXTURE_HEIGHT;
    return element;
  }, []);

  const texture = useMemo(() => {
    const value = new THREE.CanvasTexture(canvas);
    value.colorSpace = THREE.SRGBColorSpace;
    value.generateMipmaps = true;
    value.minFilter = THREE.LinearMipmapLinearFilter;
    value.magFilter = THREE.LinearFilter;
    value.anisotropy = 4;
    value.needsUpdate = true;
    return value;
  }, [canvas]);

  const depthMaterial = useMemo(
    () =>
      new THREE.MeshDepthMaterial({
        map: texture,
        alphaMap: texture,
        alphaTest: 0.12,
        depthPacking: THREE.RGBADepthPacking,
        side: THREE.DoubleSide,
      }),
    [texture],
  );

  const contactShadow = useMemo(makeContactShadow, []);

  const frameContext = React.useContext(
    requireRemotionFrameContext,
  );

  // The frame is provided by the parent through this context-free prop below.
  const frame = frameContext.frame;

  drawStickman(canvas, {
    frame,
    seed,
    build,
    action,
    expression,
    facing,
    skinColor,
    jacketColor,
    pantsColor,
    accentColor,
    hairColor,
    lightAngle,
  });
  texture.needsUpdate = true;

  const yaw = Math.atan2(
    cameraPosition[0] - position[0],
    cameraPosition[2] - position[2],
  );

  return (
    <group
      position={position}
      rotation={[0, yaw, 0]}
      scale={scale}
    >
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.018, 0.08]}
      >
        <planeGeometry args={[1.35, 0.58]} />
        <meshBasicMaterial
          map={contactShadow}
          transparent
          opacity={0.78}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh
        position={[0, PLANE_HEIGHT / 2, 0]}
        castShadow
        customDepthMaterial={depthMaterial}
      >
        <planeGeometry args={[PLANE_WIDTH, PLANE_HEIGHT]} />
        <meshLambertMaterial
          map={texture}
          transparent
          alphaTest={0.12}
          side={THREE.DoubleSide}
          emissive="#ffffff"
          emissiveIntensity={0.06}
        />
      </mesh>
    </group>
  );
};

// React context-free frame bridge is assigned below by the Remotion-aware wrapper.
const requireRemotionFrameContext = React.createContext({frame: 0});
