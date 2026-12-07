import React from "react";

/** Reusable lighting preset for the OS.Realitas cinematic visual language. */
export const LightingRig: React.FC = () => {
  return (
    <>
      <ambientLight intensity={0.72} color="#DDE3F0" />
      <directionalLight
        position={[4, 7, 5]}
        intensity={2.15}
        color="#FFF1D5"
      />
      <pointLight
        position={[-3.5, 2.2, 1.5]}
        intensity={0.8}
        distance={13}
        color="#FFD60A"
      />
      <pointLight
        position={[4, 1.5, -5]}
        intensity={0.55}
        distance={16}
        color="#6D8EAE"
      />
    </>
  );
};
