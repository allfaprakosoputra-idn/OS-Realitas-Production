import React from "react";
import {useFrame} from "@react-three/fiber";
import * as THREE from "three";

type Props = {frame: number};

export const EnvironmentGeometry: React.FC<Props> = ({frame}) => {
  const group = React.useRef<THREE.Group>(null);
  useFrame(() => {
    if (group.current) group.current.rotation.y = Math.sin(frame / 90) * 0.035;
  });

  return (
    <group ref={group}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.35, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#24262B" roughness={0.92} />
      </mesh>
      {Array.from({length: 7}).map((_, i) => (
        <mesh key={i} position={[(i - 3) * 1.65, -0.25, -2.5 - (i % 2) * 1.3]}>
          <boxGeometry args={[0.9, 2.2 + (i % 3) * 0.55, 0.8]} />
          <meshStandardMaterial color={i % 2 ? "#343840" : "#292D34"} roughness={0.8} />
        </mesh>
      ))}
      <gridHelper args={[24, 24, "#55504A", "#303238"]} position={[0, -1.33, 0]} />
    </group>
  );
};
