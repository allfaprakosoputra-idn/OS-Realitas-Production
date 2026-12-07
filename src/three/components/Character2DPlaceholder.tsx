import React from "react";
import {useFrame} from "@react-three/fiber";
import * as THREE from "three";

type Props = {frame: number};

/** Temporary flat-shaded stand-in. Replace with layered PNG/SVG character assets. */
export const Character2DPlaceholder: React.FC<Props> = ({frame}) => {
  const root = React.useRef<THREE.Group>(null);
  useFrame(() => {
    if (root.current) root.current.position.y = -0.55 + Math.sin(frame / 12) * 0.035;
  });

  return (
    <group ref={root} position={[0, -0.55, 1.2]}>
      <mesh position={[0, 0.7, 0]}>
        <circleGeometry args={[0.32, 32]} />
        <meshBasicMaterial color="#D9A27E" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <planeGeometry args={[0.82, 1.05]} />
        <meshBasicMaterial color="#E9E7DF" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-0.11, 0.74, 0.015]}>
        <circleGeometry args={[0.035, 16]} />
        <meshBasicMaterial color="#171719" />
      </mesh>
      <mesh position={[0.11, 0.74, 0.015]}>
        <circleGeometry args={[0.035, 16]} />
        <meshBasicMaterial color="#171719" />
      </mesh>
    </group>
  );
};
