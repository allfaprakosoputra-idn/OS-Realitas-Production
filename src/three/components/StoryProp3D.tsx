import React from "react";

export type StoryPropKind =
  | "barrel" | "crate" | "desk" | "chair" | "table" | "lamp"
  | "book" | "mug" | "phone" | "laptop" | "microscope" | "beaker"
  | "briefcase" | "coin" | "ship-wheel" | "toolbox" | "plant"
  | "blackboard" | "stool" | "stack-books" | "notice-board";

export type StoryProp3DProps = {
  kind: StoryPropKind;
  position?: [number, number, number];
  scale?: number | [number, number, number];
  rotationY?: number;
  tint?: string;
};

const Wood: React.FC<{color?: string}> = ({color="#865b3b"}) => (
  <meshStandardMaterial color={color} roughness={0.88} />
);

export const StoryProp3D: React.FC<StoryProp3DProps> = ({
  kind, position=[0,0,0], scale=1, rotationY=0, tint,
}) => {
  const accent=tint??"#c79a58";
  return (
    <group position={position} scale={scale} rotation={[0,rotationY,0]}>
      {kind==="barrel" ? (
        <>
          <mesh position={[0,0.42,0]} castShadow><cylinderGeometry args={[0.33,0.29,0.82,14]}/><Wood color="#805035"/></mesh>
          {[0.14,0.7].map(y=><mesh key={y} position={[0,y,0]}><torusGeometry args={[0.32,0.026,6,18]}/><meshStandardMaterial color="#3f3c40" metalness={0.4}/></mesh>)}
        </>
      ) : kind==="crate" || kind==="toolbox" ? (
        <>
          <mesh position={[0,0.42,0]} castShadow><boxGeometry args={[0.82,0.82,0.82]}/><Wood color={kind==="toolbox"?"#315d76":"#93633c"}/></mesh>
          <mesh position={[0,0.42,0.42]}><boxGeometry args={[0.65,0.64,0.03]}/><meshStandardMaterial color={kind==="toolbox"?"#53798b":"#b07a48"}/></mesh>
          <mesh position={[0,0.42,0.45]}><boxGeometry args={[0.11,0.16,0.025]}/><meshStandardMaterial color={accent} metalness={0.45}/></mesh>
        </>
      ) : kind==="desk" || kind==="table" ? (
        <>
          <mesh position={[0,0.92,0]} castShadow><boxGeometry args={[1.65,0.15,0.85]}/><Wood color="#8d613f"/></mesh>
          {[-0.68,0.68].map(x=>[-0.31,0.31].map(z=><mesh key={x+":"+z} position={[x,0.45,z]} castShadow><boxGeometry args={[0.09,0.9,0.09]}/><Wood color="#5e4334"/></mesh>))}
          {kind==="desk"?<mesh position={[0,0.45,-0.31]}><boxGeometry args={[1.38,0.7,0.08]}/><Wood color="#754b33"/></mesh>:null}
        </>
      ) : kind==="chair" || kind==="stool" ? (
        <>
          <mesh position={[0,0.72,0]} castShadow><boxGeometry args={[0.68,0.12,0.62]}/><Wood color="#8c5a39"/></mesh>
          {[-0.25,0.25].map(x=>[-0.22,0.22].map(z=><mesh key={x+":"+z} position={[x,0.35,z]}><boxGeometry args={[0.07,0.7,0.07]}/><Wood color="#574137"/></mesh>))}
          {kind==="chair"?<mesh position={[0,1.1,-0.24]} castShadow><boxGeometry args={[0.68,0.72,0.09]}/><Wood color="#83583c"/></mesh>:null}
        </>
      ) : kind==="lamp" ? (
        <>
          <mesh position={[0,1.45,0]}><cylinderGeometry args={[0.025,0.025,1.1,8]}/><meshStandardMaterial color="#52423a"/></mesh>
          <mesh position={[0,0.9,0]}><cylinderGeometry args={[0.25,0.1,0.25,12,1,true]}/><meshStandardMaterial color="#e6c37f" side={2} emissive="#e8ad48" emissiveIntensity={0.22}/></mesh>
          <pointLight position={[0,0.82,0]} intensity={0.35} distance={4} color="#ffd79a"/>
        </>
      ) : kind==="book" || kind==="stack-books" ? (
        <>
          {(kind==="book"?[0]:[0,0.13,0.26]).map((y,i)=><mesh key={i} position={[0,0.08+y,0]} rotation={[0,(i%2)*0.08,0]} castShadow><boxGeometry args={[0.58,0.12,0.78]}/><meshStandardMaterial color={["#934f43","#35657a","#bd8b45"][i%3]} roughness={0.78}/></mesh>)}
        </>
      ) : kind==="mug" ? (
        <>
          <mesh position={[0,0.14,0]}><cylinderGeometry args={[0.18,0.16,0.28,16]}/><meshStandardMaterial color={accent} roughness={0.35}/></mesh>
          <mesh position={[0.19,0.15,0]}><torusGeometry args={[0.095,0.035,8,16]}/><meshStandardMaterial color={accent}/></mesh>
        </>
      ) : kind==="phone" ? (
        <mesh position={[0,0.06,0]} rotation={[-0.05,0.18,0]}><boxGeometry args={[0.24,0.45,0.035]}/><meshStandardMaterial color="#1e2733" metalness={0.4} roughness={0.3}/></mesh>
      ) : kind==="laptop" ? (
        <>
          <mesh position={[0,0.22,-0.1]} rotation={[-0.18,0,0]}><boxGeometry args={[0.68,0.45,0.045]}/><meshStandardMaterial color="#303b48" metalness={0.42} roughness={0.32}/></mesh>
          <mesh position={[0,0.015,0.1]}><boxGeometry args={[0.72,0.035,0.48]}/><meshStandardMaterial color="#86939b" metalness={0.55}/></mesh>
        </>
      ) : kind==="microscope" ? (
        <>
          <mesh position={[0,0.08,0]}><boxGeometry args={[0.55,0.08,0.34]}/><meshStandardMaterial color="#566e83" metalness={0.45}/></mesh>
          <mesh position={[0.08,0.43,0]} rotation={[0,0,-0.28]}><cylinderGeometry args={[0.055,0.07,0.65,12]}/><meshStandardMaterial color="#536d82" metalness={0.5}/></mesh>
          <mesh position={[-0.1,0.75,0]} rotation={[0,0,-0.28]}><cylinderGeometry args={[0.045,0.045,0.3,10]}/><meshStandardMaterial color="#263d52" metalness={0.5}/></mesh>
        </>
      ) : kind==="beaker" ? (
        <mesh position={[0,0.2,0]}><cylinderGeometry args={[0.18,0.14,0.42,16,1,true]}/><meshStandardMaterial color="#a9d5db" transparent opacity={0.52} roughness={0.14} side={2}/></mesh>
      ) : kind==="briefcase" ? (
        <>
          <mesh position={[0,0.2,0]} castShadow><boxGeometry args={[0.75,0.42,0.28]}/><meshStandardMaterial color="#754936" roughness={0.8}/></mesh>
          <mesh position={[0,0.44,0]}><torusGeometry args={[0.12,0.025,6,14,Math.PI]}/><meshStandardMaterial color={accent}/></mesh>
          <mesh position={[0,0.2,0.16]}><boxGeometry args={[0.12,0.1,0.035]}/><meshStandardMaterial color={accent} metalness={0.5}/></mesh>
        </>
      ) : kind==="coin" ? (
        <mesh position={[0,0.08,0]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[0.18,0.18,0.04,24]}/><meshStandardMaterial color="#e5bd4d" metalness={0.7} roughness={0.3}/></mesh>
      ) : kind==="ship-wheel" ? (
        <>
          <mesh position={[0,0.85,0]}><torusGeometry args={[0.45,0.045,8,24]}/><Wood color="#855337"/></mesh>
          {Array.from({length:8}).map((_,i)=><mesh key={i} position={[0,0.85,0]} rotation={[0,0,i*Math.PI/4]}><boxGeometry args={[0.045,0.9,0.045]}/><Wood color="#9a6842"/></mesh>)}
          <mesh position={[0,0.85,0]}><cylinderGeometry args={[0.12,0.12,0.18,12]}/><meshStandardMaterial color={accent} metalness={0.5}/></mesh>
        </>
      ) : kind==="plant" ? (
        <>
          <mesh position={[0,0.18,0]}><cylinderGeometry args={[0.2,0.15,0.36,12]}/><meshStandardMaterial color="#9a5e43"/></mesh>
          {[[-0.18,0.65,0],[0.12,0.78,0],[-0.04,1.0,0.06]].map((p,i)=><mesh key={i} position={p as [number,number,number]} scale={[0.24,0.35,0.18]}><sphereGeometry args={[1,12,10]}/><meshStandardMaterial color={i%2?"#63814b":"#78935a"}/></mesh>)}
        </>
      ) : kind==="blackboard" || kind==="notice-board" ? (
        <>
          <mesh position={[0,1.5,0]} castShadow><boxGeometry args={[2.1,1.25,0.12]}/><meshStandardMaterial color={kind==="blackboard"?"#294744":"#b78f58"}/></mesh>
          <mesh position={[0,0.75,0]}><boxGeometry args={[2.15,0.08,0.16]}/><Wood color="#9a6e43"/></mesh>
        </>
      ) : null}
    </group>
  );
};
