import React from "react";
import {AbsoluteFill,Sequence} from "remotion";
import {WorldScene} from "../three/WorldScene";

const Label:React.FC<{eyebrow:string;title:string;detail:string;accent:string}> = ({
  eyebrow,title,detail,accent,
}) => (
  <div style={{
    position:"absolute",
    left:54,
    top:54,
    zIndex:10,
    color:"#fff",
    fontFamily:"Arial, sans-serif",
    textShadow:"0 2px 12px rgba(0,0,0,.68)",
    pointerEvents:"none",
  }}>
    <div style={{fontSize:16,fontWeight:900,letterSpacing:3}}>{eyebrow}</div>
    <div style={{fontSize:42,fontWeight:900,marginTop:10}}>{title}</div>
    <div style={{fontSize:18,fontWeight:700,marginTop:6,color:accent}}>{detail}</div>
  </div>
);

export const CharacterActingDemo:React.FC=()=>(
  <AbsoluteFill style={{background:"#18222b"}}>
    <Sequence from={0} durationInFrames={120}>
      <WorldScene
        environment="kitchen"
        characterMode="layered-rig"
        wardrobe="chef"
        expression="thinking"
        rigAction="hold"
        actingClip="pickup"
        actingDurationInFrames={120}
        heldPropKind="mug"
        handPose="open"
      />
      <Label
        eyebrow="OS.REALITAS / ACTING SYSTEM V2.2"
        title="PICK UP"
        detail="Reach → grip → lift → hold"
        accent="#f2d29a"
      />
    </Sequence>

    <Sequence from={120} durationInFrames={120}>
      <WorldScene
        environment="kitchen"
        characterMode="layered-rig"
        wardrobe="chef"
        expression="friendly"
        rigAction="hold"
        actingClip="handover-give"
        actingDurationInFrames={120}
        characterPosition={[-1.05,0,1.4]}
        secondaryCharacter={{
          wardrobe:"student",
          expression:"happy",
          position:[1.05,0,1.4],
          actingClip:"handover-receive",
          actingDurationInFrames:120,
          handPose:"open",
          propHand:"left",
        }}
        transferProp={{
          kind:"mug",
          from:[-0.75,1.24,1.62],
          to:[0.75,1.24,1.62],
          startFrame:24,
          durationInFrames:70,
          arcHeight:0.35,
          scale:0.56,
        }}
      />
      <Label
        eyebrow="OS.REALITAS / TWO-CHARACTER ACTING"
        title="HAND OVER"
        detail="Give → transfer → receive"
        accent="#f2d29a"
      />
    </Sequence>

    <Sequence from={240} durationInFrames={120}>
      <WorldScene
        environment="classroom"
        characterMode="layered-rig"
        wardrobe="student"
        expression="thinking"
        rigAction="sit"
        actingClip="sit-down"
        actingDurationInFrames={120}
      />
      <Label
        eyebrow="OS.REALITAS / BODY ACTING"
        title="SIT DOWN"
        detail="Lower body → bend knees → settle"
        accent="#f4d99d"
      />
    </Sequence>
  </AbsoluteFill>
);
