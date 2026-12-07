import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {LayeredCharacterRig, CharacterAction, CharacterExpression, CharacterOutfit} from "../three/characters/LayeredCharacterRig";

const OUTFITS: Array<{outfit:CharacterOutfit;label:string;role:string;accent:string}> = [
  {outfit:"cowboy",label:"COWBOY",role:"WESTERN STORY",accent:"#c68c51"},
  {outfit:"chef",label:"CHEF",role:"FOOD STORY",accent:"#d8aa4c"},
  {outfit:"scientist",label:"SCIENTIST",role:"SCIENCE STORY",accent:"#4e95b2"},
  {outfit:"office",label:"OFFICE WORKER",role:"SOCIAL STORY",accent:"#c45d5d"},
  {outfit:"sailor",label:"SAILOR",role:"MARITIME STORY",accent:"#4a78ac"},
];

export const CharacterRigDemo:React.FC=()=>{
  const frame=useCurrentFrame();
  const {width,height,durationInFrames}=useVideoConfig();
  const portrait=height>width;
  const segment=Math.min(OUTFITS.length-1,Math.floor(frame/60));
  const local=frame%60;
  const active=OUTFITS[segment];

  const action:CharacterAction=local<15?"idle":local<30?"speaking":local<45?"idle":"walk";
  const pose=local>=30&&local<45?"explaining":undefined;
  const expression:CharacterExpression=
    local<15?"neutral":local<30?"happy":local<45?"thinking":"confident";
  const accessory=
    active.outfit==="scientist"?"round_glasses":
    active.outfit==="office"?"tie":
    active.outfit==="sailor"?"scarf":
    "none";

  const progress=interpolate(frame,[0,durationInFrames],[0,100],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});

  return (
    <AbsoluteFill
      style={{
        background:"linear-gradient(180deg,#dce8ed 0%,#f4eee2 54%,#cdbfa8 100%)",
        overflow:"hidden",
        fontFamily:"Arial, sans-serif",
      }}
    >
      <AbsoluteFill
        style={{
          opacity:0.13,
          backgroundImage:"linear-gradient(rgba(36,27,40,.32) 1px,transparent 1px),linear-gradient(90deg,rgba(36,27,40,.32) 1px,transparent 1px)",
          backgroundSize:portrait?"64px 64px":"80px 80px",
          maskImage:"linear-gradient(to bottom,black,transparent 82%)",
        }}
      />
      <div style={{
        position:"absolute",
        left:portrait?42:76,
        top:portrait?52:48,
        color:"#241b28",
        display:"flex",
        flexDirection:"column",
        gap:8,
        zIndex:5,
      }}>
        <div style={{fontSize:portrait?21:18,fontWeight:900,letterSpacing:4}}>OS.REALITAS / CHARACTER RIG V2</div>
        <div style={{fontSize:portrait?13:12,fontWeight:700,letterSpacing:2,opacity:.65}}>ONE FIXED CHARACTER • MULTIPLE STORY WARDROBES</div>
      </div>

      <div style={{
        position:"absolute",
        left:"50%",
        bottom:portrait?152:38,
        transform:"translateX(-50%)",
        width:600,
        height:1000,
        zIndex:3,
      }}>
        <LayeredCharacterRig
          outfit={active.outfit}
          expression={expression}
          action={action}
          pose={pose}
          accessory={accessory as "none"|"round_glasses"|"tie"|"scarf"}
          seed={segment+3}
          scale={portrait?1.5:0.92}
        />
      </div>

      <div style={{
        position:"absolute",
        left:portrait?42:76,
        right:portrait?42:76,
        bottom:portrait?56:42,
        display:"flex",
        alignItems:"flex-end",
        justifyContent:"space-between",
        zIndex:6,
      }}>
        <div style={{display:"flex",flexDirection:"column",gap:7}}>
          <div style={{fontSize:portrait?13:12,fontWeight:900,letterSpacing:3,color:"#685b68"}}>{active.role}</div>
          <div style={{fontSize:portrait?36:32,fontWeight:900,letterSpacing:1,color:"#241b28"}}>{active.label}</div>
          <div style={{fontSize:portrait?13:12,fontWeight:700,color:"#685b68"}}>
            {action==="speaking"?"SPEAKING":action==="walk"?"WALK CYCLE":pose?"EXPLAINING GESTURE":"IDLE / EXPRESSION"}
          </div>
        </div>
        <div style={{display:"flex",gap:8,alignItems:"center"}}>
          {OUTFITS.map((item,index)=>(
            <div key={item.outfit} style={{
              width:portrait?13:11,
              height:portrait?13:11,
              borderRadius:99,
              background:index===segment?item.accent:"rgba(36,27,40,.2)",
              border:index===segment?"2px solid #241b28":"2px solid transparent",
            }}/>
          ))}
        </div>
      </div>
      <div style={{position:"absolute",left:0,right:0,bottom:0,height:7,background:"rgba(36,27,40,.12)",zIndex:7}}>
        <div style={{height:"100%",width:`${progress}%`,background:"#FFD60A"}}/>
      </div>
    </AbsoluteFill>
  );
};
