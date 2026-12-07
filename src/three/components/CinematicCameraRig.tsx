import * as THREE from "three";
import {Easing, interpolate} from "remotion";

export type CameraMotionPreset =
  | "cinematic"
  | "dolly-in"
  | "dolly-out"
  | "pan-left"
  | "pan-right"
  | "truck-left"
  | "truck-right"
  | "orbit"
  | "crane-up"
  | "handheld"
  | "static";

export type CinematicCameraConfig = {
  position: [number, number, number];
  rotation: [number, number, number];
  fov: number;
  near: number;
  far: number;
};

/**
 * Frame-deterministic camera motion library.
 * The same frame, dimensions and preset always produce the same transform.
 */
export const getCinematicCamera = (
  frame: number,
  width: number,
  height: number,
  durationInFrames: number,
  preset: CameraMotionPreset = "cinematic",
  intensity = 1,
): CinematicCameraConfig => {
  const isPortrait = height > width;
  const safeDuration = Math.max(1, durationInFrames - 1);
  const progress = Math.min(1, Math.max(0, frame / safeDuration));
  const eased = Easing.inOut(Easing.cubic)(progress);
  const strength = Math.min(2, Math.max(0, intensity));
  const baseY = isPortrait ? 1.05 : 0.72;
  const baseZ = 10.2;
  const targetY = isPortrait ? 0.04 : 0.12;

  const mix = (from: number, to: number, amount: number) =>
    interpolate(amount, [0, 1], [from, to]);

  const cameraPosition = new THREE.Vector3(0, baseY, baseZ);
  const lookTarget = new THREE.Vector3(0, targetY, 0);
  let roll = 0;

  switch (preset) {
    case "cinematic": {
      cameraPosition.set(
        Math.sin(eased * Math.PI * 1.25) * 0.9 * strength +
          (eased - 0.5) * 0.3 * strength,
        baseY + Math.sin(eased * Math.PI) * 0.42 * strength,
        mix(baseZ, 7.3, eased) + Math.sin(eased * Math.PI * 2) * 0.2 * strength,
      );
      lookTarget.set(
        Math.sin(eased * Math.PI * 0.7) * 0.32 * strength,
        targetY + Math.sin(eased * Math.PI * 2) * 0.08 * strength,
        0,
      );
      roll = Math.sin(eased * Math.PI * 2) * 0.012 * strength;
      break;
    }
    case "dolly-in":
      cameraPosition.z = mix(baseZ, 6.9, eased);
      break;
    case "dolly-out":
      cameraPosition.z = mix(6.9, baseZ, eased);
      break;
    case "pan-left":
      lookTarget.x = mix(0.95, -0.95, eased) * strength;
      break;
    case "pan-right":
      lookTarget.x = mix(-0.95, 0.95, eased) * strength;
      break;
    case "truck-left":
      cameraPosition.x = mix(1.45, -1.45, eased) * strength;
      break;
    case "truck-right":
      cameraPosition.x = mix(-1.45, 1.45, eased) * strength;
      break;
    case "orbit": {
      const angle = mix(-0.42, 0.42, eased) * strength;
      const radius = baseZ;
      cameraPosition.x = Math.sin(angle) * radius;
      cameraPosition.z = Math.cos(angle) * radius;
      break;
    }
    case "crane-up":
      cameraPosition.y = baseY + mix(-0.55, 1.05, eased) * strength;
      lookTarget.y = targetY + mix(-0.12, 0.22, eased) * strength;
      break;
    case "handheld":
      cameraPosition.x = Math.sin(frame * 0.115) * 0.035 * strength;
      cameraPosition.y = baseY + Math.sin(frame * 0.163 + 1.1) * 0.028 * strength;
      cameraPosition.z = baseZ + Math.sin(frame * 0.127) * 0.045 * strength;
      roll = Math.sin(frame * 0.09) * 0.0035 * strength;
      break;
    case "static":
      break;
  }

  const camera = new THREE.PerspectiveCamera(
    isPortrait ? 42 : 38,
    width / height,
    0.1,
    100,
  );
  camera.position.copy(cameraPosition);
  camera.lookAt(lookTarget);
  camera.rotation.z += roll;

  return {
    position: [cameraPosition.x, cameraPosition.y, cameraPosition.z],
    rotation: [camera.rotation.x, camera.rotation.y, camera.rotation.z],
    fov: isPortrait ? 42 : 38,
    near: 0.1,
    far: 100,
  };
};
