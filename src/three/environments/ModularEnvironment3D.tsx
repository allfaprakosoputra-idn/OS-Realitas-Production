import React from "react";
import {StoryProp3D} from "../components/StoryProp3D";
import {WorldEnvironment} from "../story/WorldKitCatalog";

const Material: React.FC<{color: string; roughness?: number; metalness?: number}> = ({
  color, roughness=0.88, metalness=0,
}) => <meshStandardMaterial color={color} roughness={roughness} metalness={metalness}/>;

const WindowPanel: React.FC<{position: [number,number,number]; color?: string}> = ({
  position, color="#9fc9dd",
}) => (
  <group position={position}>
    <mesh castShadow><boxGeometry args={[1.55,1.35,0.1]}/><Material color="#f1e7d3"/></mesh>
    <mesh position={[0,0,0.07]}><boxGeometry args={[1.35,1.15,0.04]}/><Material color={color} roughness={0.2}/></mesh>
    <mesh position={[0,0,0.105]}><boxGeometry args={[0.06,1.15,0.035]}/><Material color="#eee5d7"/></mesh>
    <mesh position={[0,0,0.105]}><boxGeometry args={[1.35,0.06,0.035]}/><Material color="#eee5d7"/></mesh>
  </group>
);

const InteriorShell: React.FC<{floor: string; wall: string; trim: string}> = ({floor,wall,trim}) => (
  <group>
    <mesh position={[0,-0.12,-1]} receiveShadow><boxGeometry args={[16,0.24,13]}/><Material color={floor}/></mesh>
    <mesh position={[0,3.45,-7.35]} receiveShadow castShadow><boxGeometry args={[16,7,0.25]}/><Material color={wall}/></mesh>
    <mesh position={[-7.85,3.45,-1]} receiveShadow><boxGeometry args={[0.25,7,13]}/><Material color={wall}/></mesh>
    <mesh position={[7.85,3.45,-1]} receiveShadow><boxGeometry args={[0.25,7,13]}/><Material color={wall}/></mesh>
    <mesh position={[0,6.95,-1]}><boxGeometry args={[16,0.16,13]}/><Material color="#e8e4dc"/></mesh>
    <mesh position={[0,0.02,-7.1]}><boxGeometry args={[15.6,0.14,0.12]}/><Material color={trim}/></mesh>
    <mesh position={[-7.65,0.02,-1]}><boxGeometry args={[0.12,0.14,12.5]}/><Material color={trim}/></mesh>
    <mesh position={[7.65,0.02,-1]}><boxGeometry args={[0.12,0.14,12.5]}/><Material color={trim}/></mesh>
  </group>
);

const HangingLights: React.FC<{count?: number; warm?: boolean; frame: number}> = ({
  count=3,warm=true,frame,
}) => (
  <>
    {Array.from({length:count}).map((_,i)=>{
      const x=(i-(count-1)/2)*3.2;
      const pulse=0.6+0.08*Math.sin(frame*0.04+i);
      return (
        <group key={i} position={[x,5.9,-0.4]}>
          <mesh position={[0,0.48,0]}><cylinderGeometry args={[0.025,0.025,0.82,8]}/><Material color="#55483e"/></mesh>
          <mesh position={[0,0.03,0]}><sphereGeometry args={[0.22,14,10]}/><meshStandardMaterial color={warm?"#ffe4ae":"#e5f3ff"} emissive={warm?"#ffbf66":"#b8e5ff"} emissiveIntensity={pulse}/></mesh>
          <pointLight position={[0,0,0]} intensity={warm?0.38:0.28} distance={5} color={warm?"#ffd39a":"#c5e8ff"}/>
        </group>
      );
    })}
  </>
);

const Cabinet: React.FC<{position: [number,number,number]; width?: number; color?: string}> = ({
  position,width=1.25,color="#c4b9a6",
}) => (
  <group position={position}>
    <mesh position={[0,0.58,0]} castShadow><boxGeometry args={[width,1.16,0.68]}/><Material color={color}/></mesh>
    <mesh position={[0,1.18,0.02]}><boxGeometry args={[width+0.08,0.1,0.78]}/><Material color="#ded7c8"/></mesh>
    <mesh position={[0,0.58,0.35]}><boxGeometry args={[0.035,1.03,0.03]}/><Material color="#837b70"/></mesh>
    {[-0.18,0.18].map(x=><mesh key={x} position={[x,0.62,0.38]}><sphereGeometry args={[0.035,8,8]}/><meshStandardMaterial color="#b18c4c" metalness={0.45}/></mesh>)}
  </group>
);

const InteriorEnvironment: React.FC<{type: "kitchen"|"classroom"|"office"|"laboratory"|"bar"; frame: number}> = ({
  type,frame,
}) => {
  const palettes = {
    kitchen:{floor:"#d0c1a5",wall:"#efd975",trim:"#f5edda"},
    classroom:{floor:"#a9a28e",wall:"#9cc8b5",trim:"#e2d6bc"},
    office:{floor:"#687680",wall:"#a9b9c8",trim:"#dce4e8"},
    laboratory:{floor:"#9ab2b1",wall:"#bed9d7",trim:"#e5efeb"},
    bar:{floor:"#4b3029",wall:"#4b303d",trim:"#bf9659"},
  } as const;
  const p=palettes[type];
  return (
    <group>
      <InteriorShell floor={p.floor} wall={p.wall} trim={p.trim}/>
      <HangingLights count={type==="bar"?5:3} warm={type!=="laboratory"} frame={frame}/>
      {type==="kitchen"?(
        <>
          {[-4.6,-3.1,-1.6,-0.1,1.4].map((x,i)=><Cabinet key={x} position={[x,0,-5.8]} width={1.42} color={i%2?"#b6c6ad":"#c3d2bd"}/>)}
          <mesh position={[-1.65,1.38,-5.65]} castShadow><boxGeometry args={[8.1,0.16,1.02]}/><Material color="#d8d2c4"/></mesh>
          <mesh position={[-5.6,1.5,-5.65]}><boxGeometry args={[1.25,2.8,1.25]}/><Material color="#d9e0e3" roughness={0.42}/></mesh>
          <mesh position={[-5.6,2.2,-4.99]}><boxGeometry args={[0.94,0.06,0.035]}/><Material color="#657b83"/></mesh>
          <mesh position={[1.5,1.08,-5.55]}><boxGeometry args={[1.1,0.1,0.84]}/><Material color="#4d5359" metalness={0.55}/></mesh>
          <WindowPanel position={[4.9,4.15,-7.16]}/>
          <StoryProp3D kind="mug" position={[0.15,1.48,-5.2]}/>
          <StoryProp3D kind="table" position={[1.45,0,1.2]}/>
          <StoryProp3D kind="chair" position={[0.25,0,2.0]}/>
          <StoryProp3D kind="plant" position={[-6.1,0,1.4]}/>
        </>
      ):null}
      {type==="classroom"?(
        <>
          <StoryProp3D kind="blackboard" position={[0,0,-7.0]}/>
          <WindowPanel position={[-5.7,4.5,-7.16]}/>
          <WindowPanel position={[5.7,4.5,-7.16]}/>
          {[-3.7,-1.25,1.25,3.7].map((x,i)=>(
            <group key={x} position={[x,0,-2.8+(i%2)*0.65]}>
              <StoryProp3D kind="desk" position={[0,0,0]}/>
              <StoryProp3D kind="chair" position={[0,0,0.9]}/>
            </group>
          ))}
          <StoryProp3D kind="desk" position={[0,0,1.8]}/>
          <StoryProp3D kind="chair" position={[0,0,2.7]}/>
        </>
      ):null}
      {type==="office"?(
        <>
          {[-5.2,-2.6,0,2.6,5.2].map(x=><WindowPanel key={x} position={[x,4.4,-7.16]}/>)}
          <StoryProp3D kind="desk" position={[-2.4,0,-2.3]}/>
          <StoryProp3D kind="chair" position={[-2.4,0,-1.3]}/>
          <StoryProp3D kind="laptop" position={[-2.4,1.02,-2.18]}/>
          <StoryProp3D kind="desk" position={[2.3,0,-2.5]}/>
          <StoryProp3D kind="chair" position={[2.3,0,-1.5]}/>
          <StoryProp3D kind="phone" position={[2.0,1.02,-2.38]}/>
          <mesh position={[0,3.1,-7.0]}><boxGeometry args={[3.4,0.06,0.12]}/><Material color="#637582"/></mesh>
          <StoryProp3D kind="plant" position={[6.3,0,1.8]}/>
        </>
      ):null}
      {type==="laboratory"?(
        <>
          <WindowPanel position={[-5.4,4.3,-7.16]}/>
          <WindowPanel position={[5.4,4.3,-7.16]}/>
          {[-3.2,0,3.2].map(x=>(
            <group key={x}>
              <StoryProp3D kind="table" position={[x,0,-3.4]}/>
              <StoryProp3D kind="beaker" position={[x-0.25,1.05,-3.4]}/>
              <StoryProp3D kind="microscope" position={[x+0.3,1.05,-3.25]}/>
            </group>
          ))}
          <mesh position={[0,3.0,-7.0]}><boxGeometry args={[4.3,1.25,0.14]}/><Material color="#244858"/></mesh>
          <mesh position={[0,3.0,-6.9]}><boxGeometry args={[3.8,0.85,0.03]}/><meshBasicMaterial color="#6ec2cb"/></mesh>
        </>
      ):null}
      {type==="bar"?(
        <>
          <mesh position={[0,1.0,-5.5]} castShadow><boxGeometry args={[12,1.8,1.2]}/><Material color="#61402e"/></mesh>
          <mesh position={[0,1.95,-5.5]}><boxGeometry args={[12.2,0.18,1.35]}/><Material color="#a77a4d"/></mesh>
          {[-4,-2,0,2,4].map(x=><StoryProp3D key={x} kind="mug" position={[x,2.06,-5.1]}/>)}
          {[-4,-2,0,2,4].map(x=><StoryProp3D key={x} kind="stool" position={[x,0,-3.5]}/>)}
          <StoryProp3D kind="table" position={[-2.6,0,1.5]}/>
          <StoryProp3D kind="chair" position={[-3.5,0,2.4]}/>
          <StoryProp3D kind="lamp" position={[5.7,0,0.8]}/>
        </>
      ):null}
    </group>
  );
};

const Building: React.FC<{
  position:[number,number,number]; width:number; height:number; color:string; windows:number;
}> = ({position,width,height,color,windows}) => (
  <group position={position}>
    <mesh position={[0,height/2,0]} castShadow><boxGeometry args={[width,height,2.4]}/><Material color={color}/></mesh>
    {Array.from({length:windows}).map((_,i)=>{
      const columns=Math.max(2,Math.floor(width/0.6));
      const rows=Math.max(2,Math.floor(height/1.15));
      const x=-width/2+0.4+(i%columns)*(width-0.8)/Math.max(1,columns-1);
      const y=0.9+Math.floor(i/columns)*1.05;
      if(y>height-0.35) return null;
      return <mesh key={i} position={[x,y,1.22]}><boxGeometry args={[0.32,0.55,0.04]}/><Material color={i%3===0?"#f4d99c":"#35546c"} roughness={0.22}/></mesh>;
    })}
    <mesh position={[0,height+0.12,0]}><boxGeometry args={[width+0.12,0.22,2.5]}/><Material color="#42464b"/></mesh>
  </group>
);

const ModernCityEnvironment: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.08,0]} receiveShadow><planeGeometry args={[60,60]}/><Material color="#767c80"/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.02,1]}><planeGeometry args={[7.5,55]}/><Material color="#3e454d"/></mesh>
    {[-2.4,2.4].map(x=><mesh key={x} rotation={[-Math.PI/2,0,0]} position={[x,0.0,1]}><planeGeometry args={[0.08,55]}/><meshBasicMaterial color="#e9dcae"/></mesh>)}
    <Building position={[-8,0,-3]} width={5.5} height={9} color="#7895a7" windows={24}/>
    <Building position={[-8,0,-13]} width={5.5} height={13} color="#526c81" windows={36}/>
    <Building position={[8,0,-4]} width={5.5} height={11} color="#a5a8a5" windows={30}/>
    <Building position={[8,0,-15]} width={5.5} height={15} color="#64818f" windows={42}/>
    <StoryProp3D kind="plant" position={[-4.5,0,-0.4]}/>
    <StoryProp3D kind="plant" position={[4.5,0,-0.2]}/>
    <StoryProp3D kind="lamp" position={[5.3,0,-6.2]}/>
  </group>
);

const MedievalHouse: React.FC<{position:[number,number,number]; color:string}> = ({position,color}) => (
  <group position={position}>
    <mesh position={[0,1.5,0]} castShadow><boxGeometry args={[3.8,3,2.8]}/><Material color={color}/></mesh>
    <mesh position={[0,3.35,0]} rotation={[0,0,0]} castShadow><coneGeometry args={[2.65,1.5,4]}/><Material color="#743f39"/></mesh>
    <mesh position={[0,0.9,1.43]}><boxGeometry args={[0.78,1.8,0.08]}/><Material color="#4b332e"/></mesh>
    <WindowPanel position={[-1.0,1.95,1.45]} color="#7d9eb0"/>
    <WindowPanel position={[1.0,1.95,1.45]} color="#7d9eb0"/>
  </group>
);

const MedievalVillageEnvironment: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.08,0]} receiveShadow><planeGeometry args={[50,50]}/><Material color="#8c805c"/></mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.01,0]}><planeGeometry args={[4.8,45]}/><Material color="#b9a071"/></mesh>
    <MedievalHouse position={[-5,0,-4]} color="#b99b78"/>
    <MedievalHouse position={[5,0,-6]} color="#9b9072"/>
    <MedievalHouse position={[-7,0,-13]} color="#b9ad8b"/>
    <StoryProp3D kind="barrel" position={[-2.7,0,-1]}/>
    <StoryProp3D kind="crate" position={[3.0,0,-1.7]}/>
    <StoryProp3D kind="plant" position={[7.4,0,-2]}/>
    <StoryProp3D kind="table" position={[0,0,-4.5]}/>
  </group>
);

const BattlefieldEnvironment: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.12,0]} receiveShadow><planeGeometry args={[70,70]}/><Material color="#756f5d"/></mesh>
    <mesh position={[0,0.12,-1]}><boxGeometry args={[16,0.24,2.5]}/><Material color="#655b4c"/></mesh>
    {Array.from({length:9}).map((_,i)=>(
      <mesh key={i} position={[-6.4+i*1.6,0.35,1.1]} castShadow>
        <boxGeometry args={[1.35,0.44,0.72]}/>
        <Material color={i%2?"#b3a18a":"#95866f"}/>
      </mesh>
    ))}
    {[-5.4,5.2].map((x,i)=>(
      <group key={x} position={[x,0,-6-i*2]}>
        <mesh position={[0,1.35,0]} rotation={[0,0,Math.PI/4]}><coneGeometry args={[1.6,2.4,4]}/><Material color={i?"#6a7059":"#897a62"}/></mesh>
        <mesh position={[0,0.14,1.3]}><boxGeometry args={[1.0,0.28,0.24]}/><Material color="#8a745c"/></mesh>
      </group>
    ))}
    <StoryProp3D kind="crate" position={[-3.7,0,2.7]}/>
    <StoryProp3D kind="crate" position={[4.2,0,-2.8]}/>
    <StoryProp3D kind="barrel" position={[6,0,2.5]}/>
  </group>
);

export const ModularEnvironment3D: React.FC<{
  type: "kitchen"|"classroom"|"office"|"laboratory"|"modern-city"|"medieval-village"|"battlefield"|"bar";
  frame: number;
}> = ({type,frame}) => {
  if(type==="modern-city") return <ModernCityEnvironment/>;
  if(type==="medieval-village") return <MedievalVillageEnvironment/>;
  if(type==="battlefield") return <BattlefieldEnvironment/>;
  return <InteriorEnvironment type={type} frame={frame}/>;
};
