import React from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {WorldScene} from "../three/WorldScene";

const SceneLabel:React.FC<{role:string;action:string;prop:string;accent:string}> = ({
  role,action,prop,accent,
}) => (
  <div style={{
    position:"absolute",
    left:54,
    top:54,
    zIndex:10,
    color:"#fff",
    fontFamily:"Arial, sans-serif",
    textShadow:"0 2px 12px rgba(0,0,0,.7)",
    pointerEvents:"none",
  }}>
    <div style={{fontSize:17,fontWeight:900,letterSpacing:3}}>OS.REALITAS / CHARACTER RIG V2.1</div>
    <div style={{fontSize:42,fontWeight:900,marginTop:10}}>{role}</div>
    <div style={{fontSize:19,fontWeight:700,marginTop:6,color:accent}}>{action} · 3D PROP: {prop}</div>
  </div>
);

export const CharacterRigInteractionDemo:React.FC=()=>{
  return (
    <AbsoluteFill style={{background:"#18222b"}}>
      <Sequence from={0} durationInFrames={90}>
        <WorldScene
          environment="kitchen"
          characterMode="layered-rig"
          wardrobe="chef"
          expression="friendly"
          rigAction="hold"
          heldPropKind="mug"
          handPose="grip"
        />
        <SceneLabel role="CHEF" action="HOLD / PRESENT" prop="MUG" accent="#f2d29a"/>
      </Sequence>
      <Sequence from={90} durationInFrames={90}>
        <WorldScene
          environment="office"
          characterMode="layered-rig"
          wardrobe="office"
          expression="thinking"
          rigAction="use"
          heldPropKind="phone"
          handPose="grip"
        />
        <SceneLabel role="OFFICE WORKER" action="USE / CHECK" prop="PHONE" accent="#b9d6ef"/>
      </Sequence>
      <Sequence from={180} durationInFrames={90}>
        <WorldScene
          environment="laboratory"
          characterMode="layered-rig"
          wardrobe="lab-coat"
          expression="confident"
          rigAction="hold"
          heldPropKind="beaker"
          handPose="grip"
        />
        <SceneLabel role="SCIENTIST" action="HOLD / INSPECT" prop="BEAKER" accent="#b6edf0"/>
      </Sequence>
      <Sequence from={270} durationInFrames={90}>
        <WorldScene
          environment="classroom"
          characterMode="layered-rig"
          wardrobe="student"
          expression="happy"
          rigAction="hold"
          heldPropKind="book"
          handPose="grip"
        />
        <SceneLabel role="STUDENT" action="HOLD / READ" prop="BOOK" accent="#f5d99b"/>
      </Sequence>
    </AbsoluteFill>
  );
};
