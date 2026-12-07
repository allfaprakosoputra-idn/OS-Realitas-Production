import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {WorldScene} from "../three/WorldScene";
import {resolveWesternShot} from "../three/story/WesternTownShotTimeline";
import {SceneTransition} from "./SceneTransition";

export const OSRealitasIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();
  const isPortrait = height > width;
  const shot = resolveWesternShot(frame);
  const opacity = interpolate(frame, [0, 10, durationInFrames - 10, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: "#2385e8"}}>
      <WorldScene />
      <AbsoluteFill
        style={{
          justifyContent: "space-between",
          alignItems: "center",
          padding: isPortrait ? "42px 38px 96px" : "42px 72px 58px",
          opacity,
          pointerEvents: "none",
        }}
      >
        <div style={{
          alignSelf: "flex-start",
          color: "#fffdf5",
          fontFamily: "Arial, sans-serif",
          fontSize: isPortrait ? 16 : 15,
          fontWeight: 900,
          letterSpacing: 3,
          textShadow: "0 2px 8px rgba(25,20,18,.55)",
        }}>
          OS.REALITAS / THE OLD WEST
        </div>
        <div style={{
          color: "#fff",
          fontFamily: "Arial, sans-serif",
          fontSize: isPortrait ? 37 : 32,
          fontWeight: 900,
          letterSpacing: 0.2,
          lineHeight: 1,
          padding: "5px 15px 9px",
          background: "rgba(20,18,20,.22)",
          WebkitTextStroke: "1.4px #171319",
          textShadow: "2px 3px 0 #171319, -1px -1px 0 #171319, 1px -1px 0 #171319, -1px 1px 0 #171319",
        }}>
          AFTER YOU.
        </div>
      </AbsoluteFill>
      <SceneTransition />
    </AbsoluteFill>
  );
};
