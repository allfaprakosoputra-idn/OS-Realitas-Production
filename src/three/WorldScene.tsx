import React from "react";
import * as THREE from "three";
import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {WesternCartoonCharacter} from "./components/WesternCartoonCharacter";
import {WesternTownEnvironment3D} from "./environments/WesternTownEnvironment3D";
import {getWesternTownCamera} from "./story/WesternTownShotTimeline";

const WesternCameraController: React.FC<{
  config: ReturnType<typeof getWesternTownCamera>;
  width: number;
  height: number;
}> = ({config, width, height}) => {
  const camera = useThree((state) => state.camera);
  // Apply frame-derived camera transforms before Three.js renders this frame.
  camera.position.set(...config.position);
  camera.rotation.set(...config.rotation);
  if (camera instanceof THREE.PerspectiveCamera) {
    camera.fov = config.fov;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  camera.updateMatrixWorld();
  return null;
};

export const WorldScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const isPortrait = height > width;
  const camera = getWesternTownCamera(frame, width, height);
  const background = "#2385e8";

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
        gl.toneMappingExposure = 1.08;
      }}
    >
      <WesternCameraController config={camera} width={width} height={height} />
      <color attach="background" args={[background]} />
      <fog attach="fog" args={["#84b9e7", 22, 54]} />
      <hemisphereLight args={["#c8e4ff", "#9a704f", 1.05]} />
      <ambientLight intensity={0.42} color="#fff0d9" />
      <directionalLight
        castShadow
        position={[-7, 12, 7]}
        intensity={2.0}
        color="#fff2d7"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-13}
        shadow-camera-right={13}
        shadow-camera-top={13}
        shadow-camera-bottom={-13}
        shadow-bias={-0.0002}
        shadow-normalBias={0.025}
      />
      <WesternTownEnvironment3D frame={frame} isPortrait={isPortrait} />
      <WesternCartoonCharacter
        position={[0, 0, 1.45]}
        cameraPosition={camera.position}
        role="cowboy"
        action={frame >= 58 && frame < 86 ? "offer" : frame >= 100 && frame < 122 ? "tip-hat" : "idle"}
        expression={frame >= 58 && frame < 86 ? "friendly" : "deadpan"}
        hat="cowboy"
        moustache
        holster
        seed={7}
        scale={1}
      />
    </ThreeCanvas>
  );
};
