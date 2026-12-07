import * as THREE from "three";
import {WorldEnvironment, WORLD_KITS} from "./WorldKitCatalog";

export type StoryShotType = "wide" | "medium" | "close" | "insert";

export type StoryShot = {
  id: string;
  start: number;
  end: number;
  type: StoryShotType;
  camera: [number,number,number];
  target: [number,number,number];
  fov: number;
  caption: string;
};

const INTERIOR_SHOTS: StoryShot[] = [
  {id:"establish",start:0,end:42,type:"wide",camera:[0,3.8,11.5],target:[0,2.1,-2.0],fov:42,caption:"ESTABLISH THE SPACE"},
  {id:"character",start:42,end:88,type:"medium",camera:[0.25,3.1,8.2],target:[0,2.0,0.6],fov:38,caption:"CHARACTER BEAT"},
  {id:"reaction",start:88,end:122,type:"close",camera:[0.15,3.35,6.0],target:[0,2.75,0.95],fov:34,caption:"REACTION"},
  {id:"object",start:122,end:150,type:"insert",camera:[2.3,2.35,5.2],target:[1.4,1.15,-1.0],fov:38,caption:"STORY OBJECT"},
];

const EXTERIOR_SHOTS: StoryShot[] = [
  {id:"establish",start:0,end:42,type:"wide",camera:[0.1,4.1,14],target:[0,2.3,-3.0],fov:44,caption:"ESTABLISH THE WORLD"},
  {id:"character",start:42,end:88,type:"medium",camera:[0.2,3.2,8.8],target:[0,2.0,0.8],fov:39,caption:"CHARACTER BEAT"},
  {id:"reaction",start:88,end:122,type:"close",camera:[0.12,3.45,6.6],target:[0,2.75,1.1],fov:35,caption:"REACTION"},
  {id:"object",start:122,end:150,type:"insert",camera:[2.7,2.3,5.6],target:[1.6,1.0,-1.1],fov:39,caption:"STORY OBJECT"},
];

const SPECIAL_SHOTS: Record<"ship"|"casino",StoryShot[]> = {
  ship: [
    {id:"ship-wide",start:0,end:42,type:"wide",camera:[0.1,4.6,14],target:[0,1.1,-0.7],fov:43,caption:"SHIP / OPEN OCEAN"},
    {id:"ship-medium",start:42,end:88,type:"medium",camera:[-2.4,3.0,8.2],target:[-1.8,1.8,0.3],fov:38,caption:"CREW"},
    {id:"ship-close",start:88,end:122,type:"close",camera:[2.2,2.9,6.1],target:[1.7,2.2,0.2],fov:34,caption:"REACTION"},
    {id:"ship-insert",start:122,end:150,type:"insert",camera:[3.3,2.3,5.0],target:[3.3,1.25,1.2],fov:38,caption:"SHIP DETAIL"},
  ],
  casino: [
    {id:"casino-wide",start:0,end:42,type:"wide",camera:[0,4.8,14],target:[0,2,-2.5],fov:44,caption:"CASINO FLOOR"},
    {id:"casino-medium",start:42,end:88,type:"medium",camera:[-2.2,3.0,8.7],target:[-2,1.7,-2],fov:38,caption:"PLAYER"},
    {id:"casino-close",start:88,end:122,type:"close",camera:[1.7,2.9,6.2],target:[1.2,2,-2],fov:34,caption:"REACTION"},
    {id:"casino-insert",start:122,end:150,type:"insert",camera:[0.5,2.1,5.2],target:[0.8,1.5,-3.4],fov:38,caption:"MACHINE DETAIL"},
  ],
};

export const resolveStoryShot = (frame:number, environment:WorldEnvironment):StoryShot => {
  const shots = environment==="ship" || environment==="casino"
    ? SPECIAL_SHOTS[environment]
    : WORLD_KITS[environment].family==="interior" ? INTERIOR_SHOTS : EXTERIOR_SHOTS;
  return shots.find(shot=>frame>=shot.start && frame<shot.end) ?? shots[shots.length-1];
};

export const getStoryWorldCamera = (
  frame:number,
  width:number,
  height:number,
  environment:WorldEnvironment,
) => {
  const shot=resolveStoryShot(frame,environment);
  const portrait=height>width;
  const verticalFov=portrait?shot.fov:Math.max(34,shot.fov-2);
  const camera=new THREE.PerspectiveCamera(verticalFov,width/height,0.1,140);
  const p=new THREE.Vector3(...shot.camera);
  const target=new THREE.Vector3(...shot.target);
  camera.position.copy(p);
  camera.lookAt(target);
  return {
    position:[p.x,p.y,p.z] as [number,number,number],
    rotation:[camera.rotation.x,camera.rotation.y,camera.rotation.z] as [number,number,number],
    fov:camera.fov,
    near:0.1,
    far:140,
    shot,
  };
};
