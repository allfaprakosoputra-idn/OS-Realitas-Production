import * as THREE from "three";

export type WesternShotType = "wide" | "medium" | "close";

export type WesternShot = {
  id: string;
  start: number;
  end: number;
  type: WesternShotType;
  camera: [number, number, number];
  target: [number, number, number];
  fov: number;
  caption: string;
};

const SHOTS: WesternShot[] = [
  {id: "street-wide", start: 0, end: 42, type: "wide", camera: [0, 3.25, 10.8], target: [0, 2.35, -2.2], fov: 40, caption: "MAIN STREET"},
  {id: "cowboy-medium", start: 42, end: 88, type: "medium", camera: [0.25, 3.0, 8.6], target: [0, 2.15, 0.9], fov: 36, caption: "THE COWBOY"},
  {id: "cowboy-close", start: 88, end: 122, type: "close", camera: [0.12, 3.35, 6.5], target: [0, 2.75, 1.5], fov: 34, caption: "A QUIET REACTION"},
  {id: "street-return", start: 122, end: 150, type: "wide", camera: [-0.18, 3.4, 10.5], target: [0, 2.35, -2.0], fov: 40, caption: "THE OLD WEST"},
];

export const resolveWesternShot = (frame: number): WesternShot =>
  SHOTS.find((shot) => frame >= shot.start && frame < shot.end) ?? SHOTS[SHOTS.length - 1];

export const getWesternTownCamera = (
  frame: number,
  width: number,
  height: number,
) => {
  const shot = resolveWesternShot(frame);
  const portrait = height > width;
  const camera = new THREE.PerspectiveCamera(
    portrait ? shot.fov : Math.max(33, shot.fov - 3),
    width / height,
    0.1,
    120,
  );
  const p = new THREE.Vector3(...shot.camera);
  const target = new THREE.Vector3(...shot.target);
  camera.position.copy(p);
  camera.lookAt(target);
  return {
    position: [p.x, p.y, p.z] as [number, number, number],
    rotation: [camera.rotation.x, camera.rotation.y, camera.rotation.z] as [number, number, number],
    fov: camera.fov,
    near: 0.1,
    far: 120,
    shot,
  };
};
