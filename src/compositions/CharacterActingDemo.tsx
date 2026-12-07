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
    <Sequence from={0} durationInFrames={90}>
      <WorldScene
        environment="kitchen"
        characterMode="layered-rig"
        wardrobe="chef"
        expression="thinking"
        rigAction="hold"
        actingClip="pickup"
        actingDurationInFrames={90}
        heldPropKind="mug"
        handPose="open"
        characterPosition={[0.85,0,1.4]}
      />
      <Label
        eyebrow="OS.REALITAS / ACTING SYSTEM V2.2"
        title="PICK UP"
        detail="Reach → grip → lift → hold"
        accent="#f2d29a"
      />
    </Sequence>

    <Sequence from={90} durationInFrames={90}>
      <WorldScene
        environment="kitchen"
        characterMode="layered-rig"
        wardrobe="chef"
        expression="friendly"
        rigAction="hold"
        actingClip="handover-give"
        actingDurationInFrames={90}
        characterPosition={[-1.05,0,1.4]}
        secondaryCharacter={{
          wardrobe:"student",
          expression:"happy",
          position:[1.05,0,1.4],
          actingClip:"handover-receive",
          actingDurationInFrames:90,
          handPose:"open",
          propHand:"left",
        }}
        transferProp={{
          kind:"mug",
          startFrame:18,
          durationInFrames:52,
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

    <Sequence from={180} durationInFrames={90}>
      <WorldScene
        environment="classroom"
        characterMode="layered-rig"
        wardrobe="student"
        expression="thinking"
        rigAction="sit"
        actingClip="sit-down"
        actingDurationInFrames={90}
        characterPosition={[0,0,2.7]}
      />
      <Label
        eyebrow="OS.REALITAS / BODY ACTING"
        title="SIT DOWN"
        detail="Lower body → bend knees → settle"
        accent="#f4d99d"
      />
    </Sequence>

    <Sequence from={270} durationInFrames={90}>
      <WorldScene
        environment="kitchen"
        characterMode="layered-rig"
        wardrobe="chef"
        expression="friendly"
        rigAction="hold"
        actingClip="place"
        actingDurationInFrames={90}
        heldPropKind="mug"
        handPose="grip"
        characterPosition={[1.0,0,1.4]}
        placeProp={{
          kind:"mug",
          position:[1.45,0.995,1.2],
          releaseAt:0.78,
          scale:0.56,
        }}
      />
      <Label
        eyebrow="OS.REALITAS / PROP CONTACT"
        title="PLACE OBJECT"
        detail="Lower → release → settle on table"
        accent="#f2d29a"
      />
    </Sequence>
  </AbsoluteFill>
);
