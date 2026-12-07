import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {WorldScene} from "../three/WorldScene";
import {resolveStoryShot} from "../three/story/StoryShotTimeline";
import {NarrativeEnvironmentType} from "../three/environments/NarrativeEnvironment3D";
import {SceneTransition} from "./SceneTransition";

export const OSRealitasIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, width, height} = useVideoConfig();
  const isPortrait = height > width;
  const activeEnvironment: NarrativeEnvironmentType = frame < 75 ? "ship" : "casino";
  const shot = resolveStoryShot(frame % 75, activeEnvironment);
  const opacity = interpolate(frame, [0, 10, durationInFrames - 10, durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sceneLabel = activeEnvironment === "ship" ? "SHIP DECK / OPEN OCEAN" : "CASINO FLOOR / SLOT HALL";

  return (
    <AbsoluteFill style={{backgroundColor: "#101114"}}>
      <WorldScene environment="showcase" />
      <AbsoluteFill
        style={{
          padding: isPortrait ? 58 : 72,
          paddingBottom: isPortrait ? 92 : 64,
          justifyContent: "space-between",
          opacity,
          pointerEvents: "none",
        }}
      >
        <div style={{display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8}}>
          <div style={{color: "#FFD60A", fontFamily: "Arial, sans-serif", fontSize: isPortrait ? 24 : 20, fontWeight: 900, letterSpacing: 4, textShadow: "0 2px 8px rgba(0,0,0,.55)"}}>
            OS.REALITAS
          </div>
          <div style={{color: "#fff4db", fontFamily: "Arial, sans-serif", fontSize: isPortrait ? 13 : 12, fontWeight: 700, letterSpacing: 2.2, textShadow: "0 2px 8px rgba(0,0,0,.7)"}}>
            3D STORY WORLD / {sceneLabel}
          </div>
        </div>
        <div style={{display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 6}}>
          <div style={{color: "#FFD60A", fontFamily: "Arial, sans-serif", fontSize: isPortrait ? 12 : 11, fontWeight: 800, letterSpacing: 3, textShadow: "0 2px 8px rgba(0,0,0,.8)"}}>
            {shot.type.toUpperCase()} SHOT
          </div>
          <div style={{color: "#ffffff", fontFamily: "Arial, sans-serif", fontSize: isPortrait ? 28 : 24, fontWeight: 900, letterSpacing: 1.5, textShadow: "0 3px 12px rgba(0,0,0,.9)"}}>
            {shot.caption}
          </div>
        </div>
      </AbsoluteFill>
      <SceneTransition />
    </AbsoluteFill>
  );
};
