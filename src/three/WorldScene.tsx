import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {EnvironmentGeometry} from "./components/EnvironmentGeometry";
import {Character2DPlaceholder} from "./components/Character2DPlaceholder";

export const WorldScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const isPortrait = height > width;
  const cameraZ = 7 - Math.min(frame / durationInFrames, 1) * 0.8;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={{
        position: isPortrait ? [0, 1.1, cameraZ] : [0, 0.65, cameraZ + 0.25],
        fov: isPortrait ? 42 : 38,
      }}
      onCreated={({gl}) => {
        gl.setClearColor("#101114", 1);
      }}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 7, 5]} intensity={2.2} />
      <EnvironmentGeometry frame={frame} />
      <Character2DPlaceholder frame={frame} />
    </ThreeCanvas>
  );
};
