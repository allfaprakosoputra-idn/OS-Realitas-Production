import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {CinematicCameraRig} from "./components/CinematicCameraRig";
import {EnvironmentGenerator} from "./components/EnvironmentGenerator";
import {LightingRig} from "./components/LightingRig";
import {Character2DPlaceholder} from "./components/Character2DPlaceholder";

export const WorldScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const isPortrait = height > width;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      style={{backgroundColor: "#101114"}}
    >
      <CinematicCameraRig />
      <fog attach="fog" args={["#101114", 13, 30]} />
      <LightingRig />
      <EnvironmentGenerator frame={frame} isPortrait={isPortrait} />
      <Character2DPlaceholder frame={frame} />
    </ThreeCanvas>
  );
};
