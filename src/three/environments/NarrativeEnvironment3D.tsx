import React from "react";
import * as THREE from "three";

export type NarrativeEnvironmentType = "ship" | "casino";

const Wood: React.FC<{color?: string}> = ({color = "#9b5c2e"}) => (
  <meshStandardMaterial color={color} roughness={0.88} />
);

const RailPost: React.FC<{position: [number, number, number]}> = ({position}) => (
  <group position={position}>
    <mesh position={[0, 0.48, 0]} castShadow>
      <cylinderGeometry args={[0.075, 0.095, 0.96, 10]} />
      <meshStandardMaterial color="#754123" roughness={0.88} />
    </mesh>
    <mesh position={[0, 0.98, 0]}>
      <sphereGeometry args={[0.095, 12, 10]} />
      <meshStandardMaterial color="#d79a42" metalness={0.25} roughness={0.55} />
    </mesh>
  </group>
);

const Sail: React.FC<{position: [number, number, number]; width: number; height: number; color: string}> = ({position, width, height, color}) => {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(width, height * 0.08);
  shape.lineTo(width * 0.12, height);
  shape.closePath();
  return (
    <mesh position={position} castShadow>
      <shapeGeometry args={[shape]} />
      <meshStandardMaterial color={color} side={THREE.DoubleSide} roughness={0.95} />
    </mesh>
  );
};

const WaveBand: React.FC<{position: [number, number, number]; scale: [number, number, number]}> = ({position, scale}) => (
  <mesh position={position} scale={scale} rotation={[-Math.PI / 2, 0, 0]}>
    <torusGeometry args={[1, 0.025, 5, 32]} />
    <meshStandardMaterial color="#64d6f5" roughness={0.35} metalness={0.1} />
  </mesh>
);

const ShipEnvironment: React.FC<{frame: number}> = ({frame}) => {
  const bob = Math.sin(frame * 0.045) * 0.035;
  return (
    <group>
      {/* Open ocean gives the set a readable horizon and a reflective color field. */}
      <mesh position={[0, -0.75, -1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#167eb2" roughness={0.36} metalness={0.18} />
      </mesh>
      {Array.from({length: 13}).map((_, i) => (
        <WaveBand key={i} position={[-7 + (i % 5) * 3.5, -0.69 + bob * (i % 2 ? 1 : -1), -5 + Math.floor(i / 5) * 3.1]} scale={[0.8 + (i % 3) * 0.34, 0.38, 1]} />
      ))}

      {/* Ship hull and the timber deck. */}
      <mesh position={[0, -0.52, -0.15]} scale={[5.5, 0.92, 3.45]} castShadow receiveShadow>
        <sphereGeometry args={[1, 28, 18]} />
        <meshStandardMaterial color="#a82e25" roughness={0.68} />
      </mesh>
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[10.6, 0.28, 7.1]} />
        <Wood color="#a96837" />
      </mesh>
      {Array.from({length: 27}).map((_, i) => (
        <mesh key={i} position={[-5.1 + (i % 9) * 1.27, 0.13, -3.26 + Math.floor(i / 9) * 2.35]} receiveShadow>
          <boxGeometry args={[1.22, 0.035, 2.28]} />
          <Wood color={i % 3 === 0 ? "#b8753e" : i % 3 === 1 ? "#a96534" : "#c08049"} />
        </mesh>
      ))}

      {/* Colored bulwark and brass-trimmed railings. */}
      <mesh position={[0, 0.54, 3.33]} castShadow>
        <boxGeometry args={[10.25, 0.72, 0.18]} />
        <Wood color="#8c2d24" />
      </mesh>
      <mesh position={[0, 0.94, 3.22]}>
        <boxGeometry args={[10.3, 0.11, 0.34]} />
        <meshStandardMaterial color="#e1a34b" metalness={0.38} roughness={0.5} />
      </mesh>
      {Array.from({length: 12}).map((_, i) => (
        <RailPost key={i} position={[-5 + i * 0.91, 0.5, -3.3]} />
      ))}
      {[-5, 5].map((x) => (
        <React.Fragment key={x}>
          {Array.from({length: 8}).map((_, i) => <RailPost key={i} position={[x, 0.5, -3.1 + i * 0.88]} />)}
          <mesh position={[x, 0.98, 0.05]} rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[7.0, 0.11, 0.28]} />
            <meshStandardMaterial color="#e1a34b" metalness={0.35} roughness={0.5} />
          </mesh>
        </React.Fragment>
      ))}
      <mesh position={[0, 0.96, -3.25]}>
        <boxGeometry args={[10.2, 0.11, 0.28]} />
        <meshStandardMaterial color="#e1a34b" metalness={0.35} roughness={0.5} />
      </mesh>

      {/* Mast, sails and rigging create strong layered depth in wide and close shots. */}
      <mesh position={[-2.65, 2.48, -1.55]} castShadow>
        <cylinderGeometry args={[0.105, 0.15, 5.0, 12]} />
        <Wood color="#5a3526" />
      </mesh>
      <mesh position={[-2.65, 3.35, -1.47]} castShadow>
        <boxGeometry args={[3.2, 0.095, 0.12]} />
        <Wood color="#613b2a" />
      </mesh>
      <Sail position={[-4.15, 1.05, -1.45]} width={2.95} height={2.2} color="#f0e4ca" />
      <Sail position={[-3.92, 2.25, -1.42]} width={2.5} height={1.28} color="#e4d5b9" />
      <mesh position={[-2.65, 1.7, -1.38]}>
        <cylinderGeometry args={[0.018, 0.018, 4.1, 6]} />
        <meshStandardMaterial color="#332a2d" />
      </mesh>
      {[-4.9, -3.65, -2.3, -1.05, 0.25].map((x) => (
        <mesh key={x} position={[x, 2.1, -1.35]} rotation={[0, 0, Math.atan2(2.8, x + 2.65)]}>
          <cylinderGeometry args={[0.012, 0.012, 4.2, 5]} />
          <meshStandardMaterial color="#342b2b" />
        </mesh>
      ))}

      {/* Deck props: crates, casks and a ship wheel. */}
      <mesh position={[-4.1, 0.54, 1.05]} castShadow>
        <boxGeometry args={[0.8, 0.9, 0.75]} />
        <Wood color="#704324" />
      </mesh>
      <mesh position={[-4.1, 1.01, 1.05]}>
        <boxGeometry args={[0.84, 0.06, 0.79]} />
        <meshStandardMaterial color="#d6a357" roughness={0.68} />
      </mesh>
      {[[-3.25, 0.48, -0.45], [4.05, 0.46, -1.0]].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.28, 0.32, 0.82, 12]} />
          <Wood color="#754528" />
        </mesh>
      ))}
      <group position={[3.65, 1.25, 1.55]} rotation={[0, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.42, 0.055, 8, 24]} />
          <meshStandardMaterial color="#794828" roughness={0.78} />
        </mesh>
        {Array.from({length: 8}).map((_, i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 4]}>
            <boxGeometry args={[0.055, 0.84, 0.055]} />
            <Wood color="#8f552f" />
          </mesh>
        ))}
        <mesh>
          <cylinderGeometry args={[0.1, 0.1, 0.18, 12]} />
          <meshStandardMaterial color="#d9a04f" metalness={0.5} roughness={0.45} />
        </mesh>
      </group>
    </group>
  );
};

const SlotMachine: React.FC<{position: [number, number, number]; index: number}> = ({position, index}) => (
  <group position={position}>
    <mesh position={[0, 1.15, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.25, 2.3, 0.62]} />
      <meshStandardMaterial color="#5a171c" metalness={0.32} roughness={0.42} />
    </mesh>
    <mesh position={[0, 2.34, 0]}>
      <boxGeometry args={[1.31, 0.13, 0.68]} />
      <meshStandardMaterial color="#d5a13b" metalness={0.55} roughness={0.38} />
    </mesh>
    <mesh position={[0, 1.68, 0.325]}>
      <boxGeometry args={[0.96, 0.74, 0.045]} />
      <meshStandardMaterial color="#17171d" metalness={0.18} roughness={0.34} />
    </mesh>
    {[ -0.3, 0, 0.3 ].map((x) => (
      <mesh key={x} position={[x, 1.68, 0.36]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.105, 0.105, 0.035, 18]} />
        <meshStandardMaterial color={index % 2 ? "#fff0ca" : "#f5dfb7"} roughness={0.42} />
      </mesh>
    ))}
    <mesh position={[0, 0.78, 0.355]}>
      <boxGeometry args={[0.55, 0.22, 0.06]} />
      <meshStandardMaterial color="#d2a03c" metalness={0.45} roughness={0.42} />
    </mesh>
    <mesh position={[0.48, 1.02, 0.35]} rotation={[0, 0, -0.32]}>
      <cylinderGeometry args={[0.035, 0.035, 0.42, 8]} />
      <meshStandardMaterial color="#f0d28c" metalness={0.58} roughness={0.35} />
    </mesh>
    <mesh position={[0, 2.04, 0.36]}>
      <boxGeometry args={[0.72, 0.18, 0.035]} />
      <meshStandardMaterial color="#f5d65f" emissive="#b66b15" emissiveIntensity={0.16} roughness={0.55} />
    </mesh>
  </group>
);

const CasinoEnvironment: React.FC = () => (
  <group>
    <mesh position={[0, -0.1, 0]} receiveShadow>
      <boxGeometry args={[16, 0.2, 12]} />
      <meshStandardMaterial color="#38191e" roughness={0.88} />
    </mesh>
    {Array.from({length: 12}).map((_, i) => (
      <mesh key={i} position={[-7.1 + i * 1.29, 0.015, 0]} receiveShadow>
        <boxGeometry args={[1.25, 0.025, 11.7]} />
        <meshStandardMaterial color={i % 2 ? "#4a2023" : "#55272a"} roughness={0.9} />
      </mesh>
    ))}
    <mesh position={[0, 2.5, -5.35]} castShadow>
      <boxGeometry args={[16, 5.1, 0.45]} />
      <meshStandardMaterial color="#4d171b" roughness={0.82} />
    </mesh>
    <mesh position={[0, 5.05, -5.07]}>
      <boxGeometry args={[16, 0.22, 0.7]} />
      <meshStandardMaterial color="#d9a645" metalness={0.42} roughness={0.44} />
    </mesh>
    {Array.from({length: 7}).map((_, i) => (
      <group key={i} position={[-6.25 + i * 2.08, 0, -3.95]}>
        <SlotMachine position={[0, 0, 0]} index={i} />
        <mesh position={[0, 0.07, 0.68]} castShadow>
          <cylinderGeometry args={[0.34, 0.38, 0.13, 18]} />
          <meshStandardMaterial color="#a92a25" roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.47, 0.68]}>
          <cylinderGeometry args={[0.045, 0.045, 0.75, 10]} />
          <meshStandardMaterial color="#a8a5a3" metalness={0.68} roughness={0.34} />
        </mesh>
        <mesh position={[0, 0.86, 0.68]}>
          <cylinderGeometry args={[0.3, 0.3, 0.09, 18]} />
          <meshStandardMaterial color="#b62f29" roughness={0.72} />
        </mesh>
      </group>
    ))}
    {/* Gold ceiling ribs and warm hanging lamps. */}
    {[-6, -3, 0, 3, 6].map((x) => (
      <React.Fragment key={x}>
        <mesh position={[x, 4.9, -1.9]}>
          <boxGeometry args={[0.09, 0.12, 7.4]} />
          <meshStandardMaterial color="#d4a44d" metalness={0.45} roughness={0.42} />
        </mesh>
        <mesh position={[x, 4.35, 0.3]}>
          <cylinderGeometry args={[0.09, 0.12, 0.55, 10]} />
          <meshStandardMaterial color="#5d3528" roughness={0.8} />
        </mesh>
        <mesh position={[x, 4.06, 0.3]}>
          <sphereGeometry args={[0.2, 14, 10]} />
          <meshStandardMaterial color="#ffe3a0" emissive="#ffbd56" emissiveIntensity={0.65} roughness={0.48} />
        </mesh>
      </React.Fragment>
    ))}
    <mesh position={[0, 0.62, 2.1]} castShadow>
      <boxGeometry args={[9, 1.1, 0.7]} />
      <meshStandardMaterial color="#6b1d25" roughness={0.7} />
    </mesh>
    <mesh position={[0, 1.2, 2.1]}>
      <boxGeometry args={[9.1, 0.12, 0.82]} />
      <meshStandardMaterial color="#d6a34a" metalness={0.45} roughness={0.4} />
    </mesh>
  </group>
);

export const NarrativeEnvironment3D: React.FC<{
  type: NarrativeEnvironmentType;
  frame: number;
}> = ({type, frame}) => (
  <group>
    {type === "ship" ? <ShipEnvironment frame={frame} /> : <CasinoEnvironment />}
  </group>
);
