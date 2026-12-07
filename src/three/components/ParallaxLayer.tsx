import React from "react";
import {useCurrentFrame} from "remotion";

type Props = {
  children: React.ReactNode;
  position?: [number, number, number];
  amplitude?: number;
  phase?: number;
  frequency?: number;
};

/**
 * Small frame-based drift to create depth separation.
 * Keep amplitude subtle to avoid distracting from the subject.
 */
export const ParallaxLayer: React.FC<Props> = ({
  children,
  position = [0, 0, 0],
  amplitude = 0.1,
  phase = 0,
  frequency = 100,
}) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame / frequency + phase) * amplitude;
  const driftY = Math.cos(frame / (frequency * 1.35) + phase) * amplitude * 0.18;

  return (
    <group position={[position[0] + driftX, position[1] + driftY, position[2]]}>
      {children}
    </group>
  );
};
