import React from "react";
import * as THREE from "three";
import {ThreeCanvas} from "@remotion/three";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {
  CameraMotionPreset,
  getCinematicCamera,
} from "./components/CinematicCameraRig";
import {EnvironmentGenerator} from "./components/EnvironmentGenerator";
import {LightingRig} from "./components/LightingRig";
import {StickmanCharacter} from "./components/StickmanCharacter";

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
      onCreated={({gl}) => {
        gl.shadowMap.enabled = true;
        gl.shadowMap.type = THREE.PCFSoftShadowMap;
      }}
    >
      <fog attach="fog" args={["#101114", 13, 30]} />
      <LightingRig />
      <EnvironmentGenerator frame={frame} isPortrait={isPortrait} />
      <StickmanCharacter
        position={[0, -1.35, 1.2]}
        cameraPosition={camera.position}
        build="adult"
        action="walk"
        expression="neutral"
        facing={1}
        seed={11}
        skinColor="#ffe2c2"
        jacketColor="#f2eee6"
        pantsColor="#3d4440"
        accentColor="#d9ad42"
        hairColor="#4b342f"
      />
    </ThreeCanvas>
  );
};
