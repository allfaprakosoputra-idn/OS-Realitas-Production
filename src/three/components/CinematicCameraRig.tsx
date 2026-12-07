import * as THREE from "three";
import {Easing, interpolate} from "remotion";

export type CinematicCameraConfig = {
  position: [number, number, number];
  rotation: [number, number, number];
  fov: number;
  near: number;
  far: number;
};

/**
 * Pure, frame-deterministic camera path.
 * The same frame and composition dimensions always return the same camera.
 */
export const getCinematicCamera = (
  frame: number,
  width: number,
  height: number,
  durationInFrames: number,
): CinematicCameraConfig => {
  const isPortrait = height > width;
  const progress = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [0, 1],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );
  const eased = Easing.inOut(Easing.cubic)(progress);

  const cameraPosition = new THREE.Vector3(
    Math.sin(progress * Math.PI) * (isPortrait ? 0.12 : 0.42),
    (isPortrait ? 1.05 : 0.72) + Math.sin(progress * Math.PI) * 0.08,
    interpolate(eased, [0, 1], [9.2, 8.0]),
  );
  const lookTarget = new THREE.Vector3(0, isPortrait ? 0.04 : 0.12, 0);
  const camera = new THREE.PerspectiveCamera(isPortrait ? 42 : 38, width / height, 0.1, 100);
  camera.position.copy(cameraPosition);
  camera.lookAt(lookTarget);

  return {
    position: [cameraPosition.x, cameraPosition.y, cameraPosition.z],
    rotation: [camera.rotation.x, camera.rotation.y, camera.rotation.z],
    fov: isPortrait ? 42 : 38,
    near: 0.1,
    far: 100,
  };
};
