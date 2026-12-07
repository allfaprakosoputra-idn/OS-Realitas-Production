import React from "react";
import * as THREE from "three";
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";

/**
 * Frame-deterministic camera path.
 * The same frame always produces the same camera transform.
 */
export const CinematicCameraRig: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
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
  const lookMatrix = new THREE.Matrix4().lookAt(
    cameraPosition,
    lookTarget,
    new THREE.Vector3(0, 1, 0),
  );
  const cameraRotation = new THREE.Euler().setFromRotationMatrix(lookMatrix);

  return (
    <perspectiveCamera
      makeDefault
      position={[cameraPosition.x, cameraPosition.y, cameraPosition.z]}
      rotation={[cameraRotation.x, cameraRotation.y, cameraRotation.z]}
      fov={isPortrait ? 42 : 38}
      near={0.1}
      far={100}
    />
  );
};
