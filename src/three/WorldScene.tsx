import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {
  CameraMotionPreset,
  getCinematicCamera,
} from "./components/CinematicCameraRig";
import {EnvironmentGenerator} from "./components/EnvironmentGenerator";
import {LightingRig} from "./components/LightingRig";
import {Character2DPlaceholder} from "./components/Character2DPlaceholder";

type WorldSceneProps = {
  cameraMotion?: CameraMotionPreset;
  cameraIntensity?: number;
};

export const WorldScene: React.FC<WorldSceneProps> = ({
  cameraMotion = "cinematic",
  cameraIntensity = 1,
}) => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const isPortrait = height > width;
  const camera = getCinematicCamera(
    frame,
    width,
    height,
    durationInFrames,
    cameraMotion,
    cameraIntensity,
  );

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={camera}
      style={{backgroundColor: "#101114"}}
    >
      <fog attach="fog" args={["#101114", 13, 30]} />
      <LightingRig />
      <EnvironmentGenerator frame={frame} isPortrait={isPortrait} />
      <Character2DPlaceholder frame={frame} />
    </ThreeCanvas>
  );
};
