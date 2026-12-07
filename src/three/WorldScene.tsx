import React from "react";
import * as THREE from "three";
import {ThreeCanvas} from "@remotion/three";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {LightingRig} from "./components/LightingRig";
import {
  NarrativeEnvironment3D,
  NarrativeEnvironmentType,
} from "./environments/NarrativeEnvironment3D";
import {StylizedCharacter3D} from "./characters/StylizedCharacter3D";
import {storyCameraConfig} from "./story/StoryShotTimeline";

type WorldSceneProps = {
  /** showcase cuts from the ship set to the casino set; production scenes should select one set */
  environment?: NarrativeEnvironmentType | "showcase";
};

const CookingLadle: React.FC = () => (
  <group rotation={[0.1, 0, -0.28]}>
    <mesh position={[0, 0.18, 0]} castShadow>
      <cylinderGeometry args={[0.025, 0.018, 0.38, 10]} />
      <meshStandardMaterial color="#8a542c" roughness={0.74} />
    </mesh>
    <mesh position={[0, 0.4, 0]}>
      <sphereGeometry args={[0.095, 16, 12]} />
      <meshStandardMaterial color="#a7adb1" metalness={0.68} roughness={0.34} />
    </mesh>
  </group>
);

const GoldCoin: React.FC = () => (
  <mesh rotation={[Math.PI / 2, 0, 0]}>
    <cylinderGeometry args={[0.115, 0.115, 0.035, 24]} />
    <meshStandardMaterial color="#edbf45" metalness={0.74} roughness={0.28} />
  </mesh>
);

export const WorldScene: React.FC<WorldSceneProps> = ({environment = "showcase"}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const activeEnvironment: NarrativeEnvironmentType =
    environment === "showcase" ? (frame < 75 ? "ship" : "casino") : environment;
  const localFrame = environment === "showcase" ? frame % 75 : frame % 75;
  const camera = storyCameraConfig(localFrame, width, height, activeEnvironment);

  const shipScene = activeEnvironment === "ship";
  const background = shipScene ? "#6eb4df" : "#27171d";

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={camera}
      style={{backgroundColor: background}}
      onCreated={({gl}) => {
        gl.shadowMap.enabled = true;
        gl.shadowMap.type = THREE.PCFSoftShadowMap;
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.12;
      }}
    >
      <color attach="background" args={[background]} />
      <fog attach="fog" args={[background, shipScene ? 24 : 19, shipScene ? 58 : 42]} />
      <hemisphereLight args={[shipScene ? "#c8edff" : "#ffd7a3", "#44313b", 1.0]} />
      <LightingRig />
      <directionalLight
        position={[-5, 9, 6]}
        intensity={shipScene ? 1.3 : 1.0}
        color={shipScene ? "#fff1d4" : "#ffe0ae"}
        castShadow
      />
      {shipScene ? (
        <>
          <pointLight position={[1, 4, -1]} intensity={0.55} color="#8ddcff" distance={18} />
          <NarrativeEnvironment3D type="ship" frame={localFrame} />
          <StylizedCharacter3D
            role="chef"
            action={localFrame < 18 ? "walk" : localFrame < 54 ? "point" : "react"}
            expression={localFrame < 18 ? "neutral" : localFrame < 54 ? "happy" : "shock"}
            pose={localFrame >= 18 && localFrame < 36 ? "presenting" : "neutral"}
            position={[-2.55, 0.15, 0.5]}
            rotationY={-0.12}
            variant={1}
            heldProp={<CookingLadle />}
          />
          <StylizedCharacter3D
            role="captain"
            action={localFrame < 36 ? "idle" : "react"}
            expression={localFrame < 36 ? "neutral" : "shock"}
            position={[2.25, 0.15, -0.25]}
            rotationY={0.14}
            variant={2}
          />
          <StylizedCharacter3D
            role="sailor"
            action={localFrame < 36 ? "idle" : "walk"}
            expression="happy"
            position={[0.1, 0.15, -1.65]}
            scale={0.82}
            variant={3}
          />
        </>
      ) : (
        <>
          <pointLight position={[0, 4, 0]} intensity={1.2} color="#ff9d4d" distance={22} />
          <pointLight position={[-5, 2.7, -3]} intensity={0.9} color="#e84b3e" distance={13} />
          <NarrativeEnvironment3D type="casino" frame={localFrame} />
          <StylizedCharacter3D
            role="casino-player"
            action={localFrame < 18 ? "idle" : localFrame < 54 ? "react" : "point"}
            expression={localFrame < 18 ? "neutral" : localFrame < 36 ? "happy" : localFrame < 54 ? "shock" : "thinking"}
            position={[-2.15, 0.02, -1.95]}
            rotationY={-0.05}
            variant={1}
            heldProp={<GoldCoin />}
          />
          <StylizedCharacter3D
            role="companion"
            hat="cap"
            action={localFrame < 36 ? "idle" : "react"}
            expression={localFrame < 36 ? "neutral" : "shock"}
            position={[0.1, 0.02, -1.75]}
            rotationY={0.08}
            scale={0.96}
            variant={2}
          />
        </>
      )}
    </ThreeCanvas>
  );
};
