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
        preset="analyst"
        action="idle"
        expression="neutral"
        facing={1}
        seed={11}
        cues={[
          {start: 0, end: 42, pose: "thinking", expression: "dazed", mouthShape: "closed"},
          {start: 42, end: 92, pose: "presenting", expression: "stern", mouthShape: "wide", handPose: "open"},
          {start: 92, end: 130, action: "run", expression: "neutral", mouthShape: "round", handPose: "fist"},
          {start: 130, end: 150, action: "sit", expression: "dazed", mouthShape: "closed"},
        ]}
      />
    </ThreeCanvas>
  );
};
