import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";

type Props = {
  color?: string;
  durationInFrames?: number;
};

/** Deterministic fade-in/fade-out overlay for scene boundaries. */
export const SceneTransition: React.FC<Props> = ({
  color = "#101114",
  durationInFrames: requestedDuration = 14,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const fadeFrames = Math.min(requestedDuration, Math.floor(durationInFrames / 3));

  const enter = interpolate(frame, [0, fadeFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exit = interpolate(
    frame,
    [Math.max(0, durationInFrames - fadeFrames), durationInFrames - 1],
    [0, 1],
    {extrapolateLeft: "clamp", extrapolateRight: "clamp"},
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        opacity: Math.max(enter, exit),
        pointerEvents: "none",
      }}
    />
  );
};
