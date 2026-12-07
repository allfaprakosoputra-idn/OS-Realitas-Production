import React from "react";
import * as THREE from "three";
import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import {useCurrentFrame,useVideoConfig} from "remotion";
import {IllustratedCharacter2D} from "./components/IllustratedCharacter2D";
import {StoryProp3D,StoryPropKind} from "./components/StoryProp3D";
import {NarrativeEnvironment3D} from "./environments/NarrativeEnvironment3D";
import {WesternTownEnvironment3D} from "./environments/WesternTownEnvironment3D";
import {ModularEnvironment3D} from "./environments/ModularEnvironment3D";
import {CharacterPreset,Wardrobe,CharacterExpression,CharacterAction,CharacterHat,CharacterHair,CharacterAccessory} from "./characters/paintIllustratedCharacter";
import {getStoryWorldCamera} from "./story/StoryCameraTimeline";
import {WORLD_KITS,WorldEnvironment} from "./story/WorldKitCatalog";

type Props = {
  environment?: WorldEnvironment;
  characterPreset?: CharacterPreset;
  wardrobe?: Wardrobe;
  expression?: CharacterExpression;
  action?: CharacterAction;
  hat?: CharacterHat;
  hair?: CharacterHair;
  accessory?: CharacterAccessory;
};

const CameraController: React.FC<{
  config:ReturnType<typeof getStoryWorldCamera>;
  width:number;
  height:number;
}> = ({config,width,height}) => {
  const camera=useThree(state=>state.camera);
  camera.position.set(...config.position);
  camera.rotation.set(...config.rotation);
  if(camera instanceof THREE.PerspectiveCamera){
    camera.fov=config.fov;
    camera.aspect=width/height;
    camera.updateProjectionMatrix();
  }
  camera.updateMatrixWorld();
  return null;
};

const HeldProp: React.FC<{kind:StoryPropKind}> = ({kind}) => (
  <StoryProp3D kind={kind} position={[0,0,0]} scale={0.62}/>
);

const heldPropFor = (environment:WorldEnvironment):StoryPropKind|undefined => {
  const map:Partial<Record<WorldEnvironment,StoryPropKind>> = {
    kitchen:"mug",
    classroom:"book",
    office:"briefcase",
    laboratory:"beaker",
    casino:"coin",
    ship:"ship-wheel",
    bar:"mug",
    "medieval-village":"book",
  };
  return map[environment];
};

const modularEnvironments = [
  "kitchen","classroom","office","laboratory","modern-city",
  "medieval-village","battlefield","bar",
] as const;

export const WorldScene:React.FC<Props> = ({
  environment="western-town",
  characterPreset,
  wardrobe,
  expression="deadpan",
  action,
  hat,
  hair,
  accessory="none",
}) => {
  const frame=useCurrentFrame();
  const {width,height}=useVideoConfig();
  const isPortrait=height>width;
  const kit=WORLD_KITS[environment];
  const camera=getStoryWorldCamera(frame,width,height,environment);
  const preset=characterPreset??kit.defaultCharacter;
  const held=heldPropFor(environment);
  const resolvedAction=action??(frame>=58&&frame<86?"offer":frame>=100&&frame<122?"point":"idle");
  const resolvedExpression=expression==="deadpan" && frame>=58 && frame<86 ? "friendly" : expression;

  return (
    <ThreeCanvas
      width={width}
      height={height}
      camera={camera}
      style={{backgroundColor:kit.background}}
      onCreated={({gl})=>{
        gl.shadowMap.enabled=true;
        gl.shadowMap.type=THREE.PCFSoftShadowMap;
        gl.outputColorSpace=THREE.SRGBColorSpace;
        gl.toneMapping=THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure=1.08;
      }}
    >
      <CameraController config={camera} width={width} height={height}/>
      <color attach="background" args={[kit.background]}/>
      <fog attach="fog" args={[kit.fog,kit.fogNear,kit.fogFar]}/>
      <hemisphereLight args={[kit.ambient,"#403a3a",1.0]}/>
      <ambientLight intensity={0.46} color={kit.ambient}/>
      <directionalLight
        castShadow
        position={[-7,12,7]}
        intensity={environment==="bar"||environment==="casino"?1.2:1.85}
        color={kit.key}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-13}
        shadow-camera-right={13}
        shadow-camera-top={13}
        shadow-camera-bottom={-13}
        shadow-bias={-0.0002}
        shadow-normalBias={0.025}
      />
      {environment==="western-town"?<WesternTownEnvironment3D frame={frame} isPortrait={isPortrait}/>:null}
      {environment==="ship"||environment==="casino"?<NarrativeEnvironment3D type={environment} frame={frame}/>:null}
      {(modularEnvironments as readonly string[]).includes(environment)?(
        <ModularEnvironment3D
          type={environment as typeof modularEnvironments[number]}
          frame={frame}
        />
      ):null}
      <IllustratedCharacter2D
        position={[0,0,1.4]}
        cameraPosition={camera.position}
        preset={preset}
        wardrobe={wardrobe??kit.defaultWardrobe}
        expression={resolvedExpression}
        action={resolvedAction}
        hat={hat}
        hair={hair}
        accessory={accessory}
        seed={11}
        scale={1}
        heldProp={held?<HeldProp kind={held}/>:undefined}
        heldPropOffset={[0.74,1.45,0.18]}
      />
    </ThreeCanvas>
  );
};
