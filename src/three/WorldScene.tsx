import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {getCinematicCamera} from "./components/CinematicCameraRig";
import {EnvironmentGenerator} from "./components/EnvironmentGenerator";
import {LightingRig} from "./components/LightingRig";
import {Character2DPlaceholder} from "./components/Character2DPlaceholder";

export const WorldScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const isPortrait = height > width;
  const camera = getCinematicCamera(frame, width, height, durationInFrames);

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
