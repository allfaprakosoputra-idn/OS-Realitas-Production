import React, {useMemo} from "react";
import * as THREE from "three";

const WoodMaterial: React.FC<{color: string; roughness?: number}> = ({color, roughness = 0.9}) => (
  <meshStandardMaterial color={color} roughness={roughness} />
);

const Window: React.FC<{position: [number, number, number]; width?: number; height?: number}> = ({
  position, width = 0.78, height = 1.35,
}) => (
  <group position={position}>
    <mesh castShadow>
      <boxGeometry args={[width + 0.18, height + 0.18, 0.12]} />
      <WoodMaterial color="#6a402d" />
    </mesh>
    <mesh position={[0, 0, 0.075]}>
      <boxGeometry args={[width, height, 0.045]} />
      <meshStandardMaterial color="#24435a" roughness={0.26} metalness={0.05} />
    </mesh>
    <mesh position={[0, 0, 0.105]}>
      <boxGeometry args={[0.055, height, 0.035]} />
      <WoodMaterial color="#e0c89a" />
    </mesh>
    <mesh position={[0, 0, 0.11]}>
      <boxGeometry args={[width, 0.055, 0.035]} />
      <WoodMaterial color="#e0c89a" />
    </mesh>
  </group>
);

const SignFace: React.FC<{text: string; width: number; position: [number, number, number]; variant: number}> = ({text, width, position, variant}) => {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Could not draw western shop sign");
    ctx.fillStyle = variant % 2 ? "#24323a" : "#512b25";
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = "#dfbd86";
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 112);
    ctx.fillStyle = "#f3dfb8";
    ctx.font = "bold 54px Georgia";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text.toUpperCase(), 256, 66, 470);
    const value = new THREE.CanvasTexture(canvas);
    value.colorSpace = THREE.SRGBColorSpace;
    return value;
  }, [text, variant]);
  return (
    <mesh position={position}>
      <planeGeometry args={[width, width * 0.25]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
};

const Door: React.FC<{position: [number, number, number]}> = ({position}) => (
  <group position={position}>
    <mesh position={[0, 0.95, 0]} castShadow>
      <boxGeometry args={[0.9, 1.9, 0.12]} />
      <WoodMaterial color="#3c2a28" />
    </mesh>
    <mesh position={[0, 0.95, 0.085]}>
      <boxGeometry args={[0.68, 1.68, 0.055]} />
      <WoodMaterial color="#805035" />
    </mesh>
    {[-0.19, 0.19].map((x) => (
      <mesh key={x} position={[x, 0.95, 0.13]}>
        <boxGeometry args={[0.035, 1.52, 0.02]} />
        <WoodMaterial color="#d0a06a" />
      </mesh>
    ))}
    <mesh position={[0.27, 0.93, 0.18]}>
      <sphereGeometry args={[0.045, 10, 10]} />
      <meshStandardMaterial color="#d6aa4f" metalness={0.64} roughness={0.35} />
    </mesh>
  </group>
);

const Storefront: React.FC<{
  position: [number, number, number];
  width: number;
  height: number;
  wall: string;
  trim: string;
  sign: string;
  variant?: number;
}> = ({position, width, height, wall, trim, sign, variant = 0}) => {
  const frontZ = 0.68;
  const panelCount = Math.max(5, Math.floor(width / 0.32));
  return (
    <group position={position}>
      {/* Main timber building shell */}
      <mesh position={[0, height / 2, -0.12]} castShadow receiveShadow>
        <boxGeometry args={[width, height, 1.6]} />
        <WoodMaterial color={wall} />
      </mesh>
      {/* Vertical boards over the facade */}
      {Array.from({length: panelCount}).map((_, i) => (
        <mesh key={i} position={[-width / 2 + 0.16 + i * (width - 0.32) / Math.max(1, panelCount - 1), height / 2, frontZ]}>
          <boxGeometry args={[0.035, height - 0.2, 0.035]} />
          <WoodMaterial color={i % 2 ? trim : wall} />
        </mesh>
      ))}
      {/* Timber framing */}
      {[-width / 2 + 0.12, width / 2 - 0.12].map((x) => (
        <mesh key={x} position={[x, height / 2, frontZ + 0.04]} castShadow>
          <boxGeometry args={[0.2, height + 0.15, 0.22]} />
          <WoodMaterial color={trim} />
        </mesh>
      ))}
      <mesh position={[0, height + 0.12, -0.1]} castShadow>
        <boxGeometry args={[width + 0.35, 0.28, 1.85]} />
        <WoodMaterial color="#4a322b" />
      </mesh>
      <mesh position={[0, height + 0.34, -0.1]} castShadow>
        <boxGeometry args={[width + 0.48, 0.12, 1.98]} />
        <WoodMaterial color="#d0a36d" />
      </mesh>
      {/* Shop sign board */}
      <mesh position={[0, height - 0.6, frontZ + 0.12]} castShadow>
        <boxGeometry args={[width * 0.65, 0.55, 0.16]} />
        <WoodMaterial color={variant % 2 ? "#2c3942" : "#5b2e27"} />
      </mesh>
      <SignFace
        text={sign}
        width={width * 0.58}
        position={[0, height - 0.6, frontZ + 0.235]}
        variant={variant}
      />
      {/* Ground-floor entrances and windows */}
      <Door position={[-width * 0.22, 0, frontZ + 0.2]} />
      <Window position={[width * 0.23, 2.02, frontZ + 0.2]} width={Math.min(0.8, width * 0.23)} height={1.35} />
      <Window position={[-width * 0.23, 2.02, frontZ + 0.2]} width={Math.min(0.8, width * 0.23)} height={1.35} />
      {/* False front / western parapet */}
      <mesh position={[0, height + 0.64, -0.05]} castShadow>
        <boxGeometry args={[width * 0.82, 0.42, 1.32]} />
        <WoodMaterial color={trim} />
      </mesh>
      <mesh position={[0, height + 0.88, -0.05]}>
        <boxGeometry args={[width * 0.9, 0.12, 1.42]} />
        <WoodMaterial color="#d8b278" />
      </mesh>
      {/* Side awning on some stores */}
      {variant % 2 === 0 ? (
        <group position={[0, height - 1.15, frontZ + 0.62]}>
          <mesh rotation={[0.14, 0, 0]} position={[0, 0.03, 0]}>
            <boxGeometry args={[width * 0.92, 0.12, 1.15]} />
            <meshStandardMaterial color={variant === 0 ? "#8c342d" : "#d4b77d"} roughness={0.84} />
          </mesh>
          {Array.from({length: 7}).map((_, i) => (
            <mesh key={i} position={[-width * 0.45 + i * width * 0.15, -0.15, 0.51]}>
              <boxGeometry args={[width * 0.12, 0.35, 0.08]} />
              <meshStandardMaterial color={i % 2 ? "#f1e1c5" : "#8f342b"} roughness={0.9} />
            </mesh>
          ))}
        </group>
      ) : null}
      {/* Second-floor windows, if the facade is tall */}
      {height > 5.5 ? (
        <>
          <Window position={[-width * 0.22, height - 2.2, frontZ + 0.18]} width={0.72} height={1.18} />
          <Window position={[width * 0.22, height - 2.2, frontZ + 0.18]} width={0.72} height={1.18} />
        </>
      ) : null}
    </group>
  );
};

const TelegraphPole: React.FC<{position: [number, number, number]}> = ({position}) => (
  <group position={position}>
    <mesh position={[0, 3.1, 0]} castShadow>
      <cylinderGeometry args={[0.09, 0.13, 6.2, 10]} />
      <WoodMaterial color="#54382a" />
    </mesh>
    <mesh position={[0, 5.45, 0]} castShadow>
      <boxGeometry args={[1.35, 0.12, 0.14]} />
      <WoodMaterial color="#4b342a" />
    </mesh>
    {[-0.48, 0, 0.48].map((x) => (
      <mesh key={x} position={[x, 5.56, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.13, 8]} />
        <meshStandardMaterial color="#8a7457" roughness={0.78} />
      </mesh>
    ))}
  </group>
);

const Cable: React.FC<{from: THREE.Vector3; to: THREE.Vector3; sag?: number}> = ({from, to, sag = 0.5}) => {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      from,
      new THREE.Vector3((from.x + to.x) / 2, Math.min(from.y, to.y) - sag, (from.z + to.z) / 2),
      to,
    ]);
    return new THREE.TubeGeometry(curve, 20, 0.018, 5, false);
  }, [from.x, from.y, from.z, to.x, to.y, to.z, sag]);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#393c43" roughness={0.82} />
    </mesh>
  );
};

const Barrel: React.FC<{position: [number, number, number]}> = ({position}) => (
  <group position={position}>
    <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.32, 0.28, 0.82, 14]} />
      <WoodMaterial color="#70442e" />
    </mesh>
    {[0.14, 0.7].map((y) => (
      <mesh key={y} position={[0, y, 0]}>
        <torusGeometry args={[0.31, 0.027, 6, 16]} />
        <meshStandardMaterial color="#44393a" metalness={0.32} roughness={0.56} />
      </mesh>
    ))}
    {[-0.12, 0.08].map((x) => (
      <mesh key={x} position={[x, 0.42, 0.286]}>
        <boxGeometry args={[0.035, 0.65, 0.02]} />
        <WoodMaterial color="#b18053" />
      </mesh>
    ))}
  </group>
);

const Cloud: React.FC<{position: [number, number, number]; scale?: number}> = ({position, scale = 1}) => (
  <group position={position} scale={scale}>
    <mesh position={[-0.35, 0, 0]}>
      <sphereGeometry args={[0.45, 14, 10]} />
      <meshBasicMaterial color="#fffdf8" />
    </mesh>
    <mesh position={[0, 0.12, 0]}>
      <sphereGeometry args={[0.58, 14, 10]} />
      <meshBasicMaterial color="#fffdf8" />
    </mesh>
    <mesh position={[0.42, 0, 0]}>
      <sphereGeometry args={[0.42, 14, 10]} />
      <meshBasicMaterial color="#fffdf8" />
    </mesh>
  </group>
);

export const WesternTownEnvironment3D: React.FC<{frame: number; isPortrait: boolean}> = ({frame, isPortrait}) => {
  const cloudDrift = Math.sin(frame * 0.012) * 0.35;
  const sideScale = isPortrait ? 0.96 : 1;
  const poles = [-4.4, -10.5, -17];
  const cableSegments = poles.slice(0, -1).map((z, i) => ({
    from: new THREE.Vector3(4.8, 5.55, z),
    to: new THREE.Vector3(4.8, 5.55, poles[i + 1]),
  }));

  return (
    <group>
      {/* Blue open sky and dusty horizon are provided by scene background and fog. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, -5]} receiveShadow>
        <planeGeometry args={[70, 70]} />
        <meshStandardMaterial color="#bd955f" roughness={1} />
      </mesh>

      {/* Sandy road, worn track and boardwalks */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.085, 0]}>
        <planeGeometry args={[9.1, 52]} />
        <meshStandardMaterial color="#d8b57d" roughness={1} />
      </mesh>
      {[-5.05, 5.05].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, -0.045, -4]}>
          <planeGeometry args={[2.7, 42]} />
          <meshStandardMaterial color="#946b48" roughness={0.94} />
        </mesh>
      ))}
      {Array.from({length: 48}).map((_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-6.2 + (i % 12) * 0.22, -0.025, 5 - Math.floor(i / 12) * 9.5]}>
          <boxGeometry args={[0.2, 0.018, 2.28]} />
          <WoodMaterial color={i % 2 ? "#9a6a44" : "#80573c"} />
        </mesh>
      ))}

      {/* Repeating storefronts form a continuous main street. */}
      <Storefront position={[-4.95 * sideScale, 0, -3.6]} width={5.1} height={6.1} wall="#77362e" trim="#3d2929" sign="GENERAL STORE" variant={0} />
      <Storefront position={[-5.05 * sideScale, 0, -10.7]} width={4.65} height={5.25} wall="#6b5140" trim="#3b302b" sign="HOTEL" variant={1} />
      <Storefront position={[4.95 * sideScale, 0, -4.6]} width={5.1} height={6.0} wall="#8a684b" trim="#47332a" sign="SALOON" variant={2} />
      <Storefront position={[5.05 * sideScale, 0, -11.5]} width={4.65} height={5.4} wall="#72564b" trim="#3b2929" sign="SHERIFF" variant={3} />

      {/* Telegraph poles and sagging overhead wires on the right sidewalk. */}
      {poles.map((z) => <TelegraphPole key={z} position={[4.75, 0, z]} />)}
      {cableSegments.map((segment, i) => <Cable key={i} from={segment.from} to={segment.to} sag={0.62} />)}
      <Cable from={new THREE.Vector3(4.8, 5.56, -4.4)} to={new THREE.Vector3(0.8, 5.15, -13)} sag={0.42} />
      <Cable from={new THREE.Vector3(4.8, 5.56, -4.4)} to={new THREE.Vector3(-2.6, 5.25, -13)} sag={0.5} />

      {/* Foreground street props create scale and parallax. */}
      <Barrel position={[-4.3, 0, -0.5]} />
      <Barrel position={[4.0, 0, -1.5]} />
      <Barrel position={[-7.4, 0, -7.5]} />
      <mesh position={[3.65, 0.75, -2.1]} castShadow>
        <boxGeometry args={[0.8, 1.5, 0.5]} />
        <WoodMaterial color="#67432e" />
      </mesh>
      <mesh position={[3.65, 1.52, -2.1]}>
        <boxGeometry args={[0.86, 0.08, 0.55]} />
        <WoodMaterial color="#c29864" />
      </mesh>

      {/* Distant low-poly mesas and hills. */}
      <mesh position={[-12, 1.25, -24]} scale={[8, 2.5, 2]}>
        <coneGeometry args={[1, 1, 5]} />
        <meshStandardMaterial color="#aa7951" roughness={1} />
      </mesh>
      <mesh position={[12, 1.1, -26]} scale={[10, 2.2, 2.5]}>
        <coneGeometry args={[1, 1, 6]} />
        <meshStandardMaterial color="#b4855d" roughness={1} />
      </mesh>
      <Cloud position={[-5.2 + cloudDrift, 8.4, -20]} scale={1.4} />
      <Cloud position={[3.4 + cloudDrift * 0.7, 7.6, -17]} scale={1.0} />

      {/* Small scrub plants close to the road edge. */}
      {[-7.4, 7.2].map((x, i) => (
        <group key={i} position={[x, 0, -1 - i * 2]}>
          <mesh position={[0, 0.27, 0]} rotation={[0, 0, i ? -0.18 : 0.2]}>
            <cylinderGeometry args={[0.035, 0.065, 0.54, 6]} />
            <meshStandardMaterial color="#687044" roughness={0.95} />
          </mesh>
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 0.18, 0.25, 0]} rotation={[0, 0, side * -0.42]}>
              <cylinderGeometry args={[0.02, 0.035, 0.28, 6]} />
              <meshStandardMaterial color="#76804a" roughness={1} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};
