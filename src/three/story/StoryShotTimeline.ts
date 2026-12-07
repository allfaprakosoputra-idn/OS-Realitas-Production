import * as THREE from "three";
import {NarrativeEnvironmentType} from "../environments/NarrativeEnvironment3D";

export type StoryShotType = "wide" | "medium" | "close" | "insert" | "overhead";

export type StoryShot = {
  id: string;
  start: number;
  end: number;
  type: StoryShotType;
  camera: [number, number, number];
  target: [number, number, number];
  fov: number;
  caption: string;
};

const SHIP_SHOTS: StoryShot[] = [
  {id: "ship-establish", start: 0, end: 36, type: "wide", camera: [0.2, 4.5, 12.5], target: [0, 1.05, -0.4], fov: 42, caption: "THE WORLD"},
  {id: "ship-chef-medium", start: 36, end: 72, type: "medium", camera: [-3.1, 2.7, 6.8], target: [-2.7, 1.75, 0], fov: 36, caption: "CHARACTER ACTING"},
  {id: "ship-captain-close", start: 72, end: 108, type: "close", camera: [2.7, 2.6, 4.8], target: [2.2, 2.0, -0.2], fov: 31, caption: "FACIAL PERFORMANCE"},
  {id: "ship-prop-insert", start: 108, end: 150, type: "insert", camera: [3.0, 2.15, 4.1], target: [3.55, 1.22, 1.35], fov: 34, caption: "WORLD DETAILS"},
];

const CASINO_SHOTS: StoryShot[] = [
  {id: "casino-establish", start: 0, end: 36, type: "wide", camera: [0, 4.3, 13.4], target: [0, 2.1, -1.4], fov: 43, caption: "A CONNECTED SET"},
  {id: "casino-player", start: 36, end: 72, type: "medium", camera: [-2.2, 2.5, 6.5], target: [-2.0, 1.6, -2.4], fov: 35, caption: "CHARACTER CONTINUITY"},
  {id: "casino-faces", start: 72, end: 108, type: "close", camera: [1.8, 2.8, 4.6], target: [1.2, 1.9, -2.5], fov: 30, caption: "EXPRESSIONS"},
  {id: "casino-machine", start: 108, end: 150, type: "insert", camera: [0.6, 1.9, 3.65], target: [0.7, 1.55, -3.4], fov: 34, caption: "PROP INSERTS"},
];

export const resolveStoryShot = (
  frame: number,
  environment: NarrativeEnvironmentType,
): StoryShot => {
  const shots = environment === "ship" ? SHIP_SHOTS : CASINO_SHOTS;
  return shots.find((shot) => frame >= shot.start && frame < shot.end) ?? shots[shots.length - 1];
};

export const storyCameraConfig = (
  frame: number,
  width: number,
  height: number,
  environment: NarrativeEnvironmentType,
) => {
  const shot = resolveStoryShot(frame, environment);
  const cameraPosition = new THREE.Vector3(...shot.camera);
  const target = new THREE.Vector3(...shot.target);
  const camera = new THREE.PerspectiveCamera(shot.fov, width / height, 0.1, 100);
  camera.position.copy(cameraPosition);
  camera.lookAt(target);
  return {
    position: [cameraPosition.x, cameraPosition.y, cameraPosition.z] as [number, number, number],
    rotation: [camera.rotation.x, camera.rotation.y, camera.rotation.z] as [number, number, number],
    fov: shot.fov,
    near: 0.1,
    far: 100,
    shot,
  };
};
