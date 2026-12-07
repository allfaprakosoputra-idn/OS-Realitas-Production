import React from "react";
import {ParallaxLayer} from "./ParallaxLayer";

type Props = {
  frame: number;
  isPortrait: boolean;
};

/**
 * Procedural geometric environment.
 * All geometry is deterministic; only its parallax is animated by frame.
 */
export const EnvironmentGenerator: React.FC<Props> = ({isPortrait}) => {
  const span = isPortrait ? 5.4 : 13.5;
  const count = isPortrait ? 9 : 15;

  return (
    <>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.35, 0]}
        receiveShadow
      >
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#202329" roughness={0.94} />
      </mesh>

      <ParallaxLayer position={[0, 0, -10]} amplitude={0.035} frequency={150}>
        {Array.from({length: count}).map((_, index) => {
          const t = index / Math.max(1, count - 1);
          const x = (t - 0.5) * span;
          const height = 2.2 + ((index * 7) % 5) * 0.55;
          const width = isPortrait ? 0.62 : 0.86;

          return (
            <mesh key={index} position={[x, -0.2 + height / 2, -((index % 3) * 0.18)]}>
              <boxGeometry args={[width, height, 0.7]} />
              <meshStandardMaterial
                color={index % 2 === 0 ? "#303640" : "#292F38"}
                roughness={0.86}
              />
            </mesh>
          );
        })}
      </ParallaxLayer>

      <ParallaxLayer position={[0, 0, -5]} amplitude={0.075} phase={1.1} frequency={125}>
        {Array.from({length: count - 2}).map((_, index) => {
          const t = index / Math.max(1, count - 3);
          const x = (t - 0.5) * span * 0.88;
          const height = 1.1 + ((index * 5) % 4) * 0.48;

          return (
            <mesh key={index} position={[x, -0.45 + height / 2, 0]}>
              <boxGeometry args={[isPortrait ? 0.52 : 0.72, height, 0.6]} />
              <meshStandardMaterial color="#39404A" roughness={0.8} />
            </mesh>
          );
        })}
      </ParallaxLayer>

      <gridHelper
        args={[36, 36, "#665B3E", "#343941"]}
        position={[0, -1.33, 0]}
      />
    </>
  );
};
