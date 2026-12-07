import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {WorldScene} from "../three/WorldScene";
import {SceneTransition} from "./SceneTransition";

export const OSRealitasIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();
  const isPortrait = height > width;
  const opacity = interpolate(frame, [0, 18, durationInFrames - 18, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: "#101114"}}>
      <WorldScene />
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          padding: isPortrait ? 84 : 110,
          paddingBottom: isPortrait ? 180 : 110,
          opacity,
          pointerEvents: "none",
        }}
      >
        <div style={{color: "#FFD60A", fontFamily: "Arial, sans-serif", fontSize: isPortrait ? 30 : 26, fontWeight: 800, letterSpacing: 5}}>
          OS.REALITAS
        </div>
        <div style={{color: "#F4F4F0", fontFamily: "Arial, sans-serif", fontSize: isPortrait ? 72 : 66, fontWeight: 800, lineHeight: 1.02, marginTop: 20, maxWidth: isPortrait ? "100%" : "72%"}}>
          MEMBACA<br />DUNIA APA ADANYA.
        </div>
      </AbsoluteFill>
      <SceneTransition />
    </AbsoluteFill>
  );
};
