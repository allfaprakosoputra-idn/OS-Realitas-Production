import React from "react";
import * as THREE from "three";
import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import {useCurrentFrame,useVideoConfig} from "remotion";
import {IllustratedCharacter2D} from "./components/IllustratedCharacter2D";
import {LayeredCharacterRig3D,CharacterOutfit3D,CharacterExpression3D,CharacterRigAction,CharacterHandPose,CharacterPropHand} from "./characters/LayeredCharacterRig3D";
import {StoryProp3D,StoryPropKind} from "./components/StoryProp3D";
import {NarrativeEnvironment3D} from "./environments/NarrativeEnvironment3D";
import {WesternTownEnvironment3D} from "./environments/WesternTownEnvironment3D";
import {ModularEnvironment3D} from "./environments/ModularEnvironment3D";
import {CharacterPreset,Wardrobe,CharacterExpression,CharacterAction,CharacterHat,CharacterHair,CharacterAccessory} from "./characters/paintIllustratedCharacter";
import {getStoryWorldCamera} from "./story/StoryCameraTimeline";
import {ActingClip} from "./characters/CharacterActingTimeline";
import {WORLD_KITS,WorldEnvironment} from "./story/WorldKitCatalog";

type SecondaryCharacterConfig = {
  wardrobe: Wardrobe;
  position?: [number,number,number];
  expression?: CharacterExpression;
  action?: CharacterAction;
  accessory?: string;
  hat?: string;
  hair?: string;
  facialHair?: string;
  rigAction?: CharacterRigAction;
  actingClip?: ActingClip;
  actingStartFrame?: number;
  actingDurationInFrames?: number;
  handPose?: CharacterHandPose;
  propHand?: CharacterPropHand;
};

type TransferPropConfig = {
  kind: StoryPropKind;
  from: [number,number,number];
  to: [number,number,number];
  startFrame?: number;
  durationInFrames?: number;
  scale?: number;
  arcHeight?: number;
};

type Props = {
  environment?: WorldEnvironment;
  characterPreset?: CharacterPreset;
  wardrobe?: Wardrobe;
  expression?: CharacterExpression;
  action?: CharacterAction;
  hat?: CharacterHat;
  hair?: CharacterHair;
  accessory?: CharacterAccessory;
  characterMode?: "canvas" | "layered-rig";
  rigAction?: CharacterRigAction;
  handPose?: CharacterHandPose;
  propHand?: CharacterPropHand;
  heldPropKind?: StoryPropKind;
  characterPosition?: [number,number,number];
  actingClip?: ActingClip;
  actingStartFrame?: number;
  actingDurationInFrames?: number;
  secondaryCharacter?: SecondaryCharacterConfig;
  transferProp?: TransferPropConfig;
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

const propScaleFor = (kind:StoryPropKind) => {
  if(kind==="phone") return 0.82;
  if(kind==="mug" || kind==="beaker") return 0.56;
  if(kind==="book") return 0.44;
  if(kind==="coin") return 0.72;
  if(kind==="briefcase") return 0.34;
  return 0.42;
};

const propOffsetFor = (kind:StoryPropKind):[number,number,number] => {
  if(kind==="phone") return [0.025,-0.08,0.115];
  if(kind==="mug" || kind==="beaker") return [0.045,-0.105,0.12];
  if(kind==="book") return [0.075,-0.16,0.12];
  if(kind==="coin") return [0.015,-0.05,0.12];
  if(kind==="briefcase") return [0.08,-0.2,0.11];
  return [0.05,-0.1,0.12];
};

const HeldProp: React.FC<{kind:StoryPropKind;scale?:number}> = ({kind,scale}) => (
  <StoryProp3D kind={kind} position={[0,0,0]} scale={scale??propScaleFor(kind)}/>
);

const AnimatedTransferProp:React.FC<{config:TransferPropConfig}> = ({config}) => {
  const frame=useCurrentFrame();
  const start=config.startFrame??0;
  const duration=Math.max(1,config.durationInFrames??45);
  const raw=Math.max(0,Math.min(1,(frame-start)/duration));
  const progress=raw*raw*(3-2*raw);
  const finished=frame>=start+duration;
  if(frame<start || finished) return null;
  const position:[number,number,number]=[
    config.from[0]+(config.to[0]-config.from[0])*progress,
    config.from[1]+(config.to[1]-config.from[1])*progress
      + Math.sin(progress*Math.PI)*(config.arcHeight??0.38),
    config.from[2]+(config.to[2]-config.from[2])*progress,
  ];
  return <StoryProp3D kind={config.kind} position={position} scale={config.scale??propScaleFor(config.kind)}/>;
};

const heldPropFor = (environment:WorldEnvironment):StoryPropKind|undefined => {
  const map:Partial<Record<WorldEnvironment,StoryPropKind>> = {
    kitchen:"mug",
    classroom:"book",
    office:"phone",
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

const rigHatFromWardrobe = (hat:CharacterHat|undefined):string|undefined => {
  if(!hat) return undefined;
  const map:Record<CharacterHat,string> = {
    none:"",
    chef:"headwear/chef_hat",
    captain:"headwear/captain_cap",
    sailor:"headwear/sailor_cap",
    cowboy:"headwear/cowboy_hat",
    cap:"headwear/cap",
    beanie:"headwear/beanie",
    helmet:"headwear/aviator_helmet",
    hardhat:"headwear/hardhat",
    hood:"",
    crown:"headwear/crown",
  };
  return map[hat];
};

const wardrobeToRig:Record<Wardrobe,CharacterOutfit3D> = {
  casual:"office",
  chef:"chef",
  sailor:"sailor",
  captain:"captain",
  western:"cowboy",
  sheriff:"cowboy",
  student:"student",
  "lab-coat":"scientist",
  office:"office",
  medical:"scientist",
  uniform:"worker",
  armor:"king",
  sports:"student",
  mechanic:"worker",
  astronaut:"pilot",
  medieval:"king",
  bartender:"office",
};

const expressionToRig:Record<CharacterExpression,CharacterExpression3D> = {
  neutral:"neutral",
  deadpan:"serious",
  friendly:"happy",
  happy:"happy",
  stern:"serious",
  angry:"angry",
  sad:"tired",
  surprised:"surprised",
  thinking:"thinking",
  laugh:"laugh",
  tired:"tired",
};

const actionToRig=(action:CharacterAction|undefined):CharacterRigAction => {
  if(action==="walk") return "walk";
  if(action==="run") return "run";
  if(action==="sit") return "sit";
  if(action==="offer") return "hold";
  if(action==="react") return "speaking";
  return "idle";
};

export const WorldScene:React.FC<Props> = ({
  environment="western-town",
  characterPreset,
  wardrobe,
  expression="deadpan",
  action,
  hat,
  hair,
  accessory="none",
  characterMode="canvas",
  rigAction,
  handPose,
  propHand="right",
  heldPropKind,
  characterPosition,
  actingClip,
  actingStartFrame=0,
  actingDurationInFrames=90,
  secondaryCharacter,
  transferProp,
}) => {
  const frame=useCurrentFrame();
  const {width,height}=useVideoConfig();
  const isPortrait=height>width;
  const kit=WORLD_KITS[environment];
  const baseCamera=getStoryWorldCamera(frame,width,height,environment);
  const camera=secondaryCharacter ? (() => {
    const adjusted=new THREE.PerspectiveCamera(
      Math.max(baseCamera.fov,isPortrait?50:44),
      width/height,
      0.1,
      140,
    );
    adjusted.position.set(...baseCamera.position);
    adjusted.position.z+=isPortrait?0.9:0.45;
    adjusted.lookAt(new THREE.Vector3(0,1.8,baseCamera.shot.target[2]));
    return {
      ...baseCamera,
      position:[adjusted.position.x,adjusted.position.y,adjusted.position.z] as [number,number,number],
      rotation:[adjusted.rotation.x,adjusted.rotation.y,adjusted.rotation.z] as [number,number,number],
      fov:adjusted.fov,
    };
  })() : baseCamera;
  const preset=characterPreset??kit.defaultCharacter;
  const resolvedWardrobe=wardrobe??kit.defaultWardrobe;
  const transferStart=transferProp?.startFrame??0;
  const transferDuration=Math.max(1,transferProp?.durationInFrames??45);
  const transferFinished=Boolean(transferProp && frame>=transferStart+transferDuration);
  const transferInFlight=Boolean(transferProp && frame>=transferStart && !transferFinished);
  const held=transferProp ? undefined : (heldPropKind??heldPropFor(environment));
  const donorTransferProp=Boolean(transferProp && frame<transferStart);
  const receiverTransferProp=Boolean(transferProp && transferFinished);
  const primaryPosition=characterPosition??(secondaryCharacter?[-1.05,0,1.4] as [number,number,number]:[0,0,1.4] as [number,number,number]);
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
      {actingClip==="pickup" && heldPropKind
        && frame - actingStartFrame < actingDurationInFrames * 0.62 ? (
          <StoryProp3D
            kind={heldPropKind}
            position={[primaryPosition[0]+0.485,1.03,primaryPosition[2]+0.22]}
            scale={propScaleFor(heldPropKind)}
          />
        ) : null}
      {transferProp && transferInFlight ? <AnimatedTransferProp config={transferProp}/> : null}
      {characterMode==="layered-rig" ? (
        <LayeredCharacterRig3D
          position={primaryPosition}
          outfit={wardrobeToRig[resolvedWardrobe]}
          expression={expressionToRig[resolvedExpression]}
          action={rigAction??actionToRig(resolvedAction)}
          actingClip={actingClip}
          actingStartFrame={actingStartFrame}
          actingDurationInFrames={actingDurationInFrames}
          accessory={accessory==="round-glasses"?"round_glasses":accessory}
          hat={rigHatFromWardrobe(hat)}
          hair={hair ? (hair==="none"?"":`hair/${hair.replace("-","_")}`) : undefined}
          handPose={handPose??(held?"grip":"dot")}
          propHand={propHand}
          heldProp={held
            ? <HeldProp kind={held}/>
            : donorTransferProp && transferProp
              ? <HeldProp kind={transferProp.kind} scale={transferProp.scale??propScaleFor(transferProp.kind)}/>
              : undefined}
          heldPropOffset={held?propOffsetFor(held):undefined}
          seed={11}
          scale={1}
        />
      ) : (
        <IllustratedCharacter2D
          position={[0,0,1.4]}
          cameraPosition={camera.position}
          preset={preset}
          wardrobe={resolvedWardrobe}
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
      )}
      {characterMode==="layered-rig" && secondaryCharacter ? (
        <LayeredCharacterRig3D
          position={secondaryCharacter.position??[1.05,0,1.4]}
          outfit={wardrobeToRig[secondaryCharacter.wardrobe]}
          expression={expressionToRig[secondaryCharacter.expression??"neutral"]}
          action={secondaryCharacter.rigAction??actionToRig(secondaryCharacter.action??"idle")}
          actingClip={secondaryCharacter.actingClip}
          actingStartFrame={secondaryCharacter.actingStartFrame??0}
          actingDurationInFrames={secondaryCharacter.actingDurationInFrames??90}
          accessory={secondaryCharacter.accessory??"none"}
          hat={secondaryCharacter.hat}
          hair={secondaryCharacter.hair}
          facialHair={secondaryCharacter.facialHair}
          handPose={secondaryCharacter.handPose??"open"}
          propHand={secondaryCharacter.propHand??"left"}
          heldProp={receiverTransferProp && transferProp
            ? <HeldProp kind={transferProp.kind} scale={transferProp.scale??propScaleFor(transferProp.kind)}/>
            : undefined}
          seed={17}
          scale={1}
        />
      ) : null}
    </ThreeCanvas>
  );
};
