import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {useCurrentFrame} from "remotion";
import {EnvironmentGeometry} from "./components/EnvironmentGeometry";
import {Character2DPlaceholder} from "./components/Character2DPlaceholder";

export const WorldScene: React.FC = () => {
  const frame = useCurrentFrame();
  const cameraZ = 7 - Math.min(frame / 150, 1) * 0.8;

  return (
    <ThreeCanvas
      width={1080}
      height={1920}
      camera={{position: [0, 1.1, cameraZ], fov: 42}}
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
