import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {WorldScene} from "../three/WorldScene";

export const OSRealitasIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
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
          padding: 84,
          paddingBottom: 180,
          opacity,
          pointerEvents: "none",
        }}
      >
        <div style={{color: "#FFD60A", fontFamily: "Arial, sans-serif", fontSize: 30, fontWeight: 800, letterSpacing: 5}}>
          OS.REALITAS
        </div>
        <div style={{color: "#F4F4F0", fontFamily: "Arial, sans-serif", fontSize: 72, fontWeight: 800, lineHeight: 1.02, marginTop: 20}}>
          MEMBACA<br />DUNIA APA ADANYA.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
