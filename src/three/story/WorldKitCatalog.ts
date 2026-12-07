import {
  CharacterPreset,
  Wardrobe,
} from "../characters/paintIllustratedCharacter";

export type WorldEnvironment =
  | "western-town"
  | "ship"
  | "casino"
  | "kitchen"
  | "classroom"
  | "office"
  | "laboratory"
  | "modern-city"
  | "medieval-village"
  | "battlefield"
  | "bar";

export type EnvironmentProfile = {
  label: string;
  background: string;
  fog: string;
  fogNear: number;
  fogFar: number;
  ambient: string;
  key: string;
  ground: string;
  defaultCharacter: CharacterPreset;
  defaultWardrobe: Wardrobe;
  family: "exterior" | "interior" | "special";
};

/**
 * World selection is content-driven. The character model stays on the same
 * design bible; only the role wardrobe and world kit change.
 */
export const WORLD_KITS: Record<WorldEnvironment, EnvironmentProfile> = {
  "western-town": {
    label: "WESTERN TOWN",
    background: "#2385e8",
    fog: "#84b9e7",
    fogNear: 22,
    fogFar: 54,
    ambient: "#c8e4ff",
    key: "#fff2d7",
    ground: "#d8b57d",
    defaultCharacter: "cowboy",
    defaultWardrobe: "western",
    family: "exterior",
  },
  ship: {
    label: "SHIP / OPEN OCEAN",
    background: "#2777b6",
    fog: "#6ca9ce",
    fogNear: 22,
    fogFar: 58,
    ambient: "#c8edff",
    key: "#fff1d4",
    ground: "#a96837",
    defaultCharacter: "sailor",
    defaultWardrobe: "sailor",
    family: "special",
  },
  casino: {
    label: "CASINO FLOOR",
    background: "#27171d",
    fog: "#3d202c",
    fogNear: 16,
    fogFar: 42,
    ambient: "#ffd7a3",
    key: "#ffe0ae",
    ground: "#38191e",
    defaultCharacter: "office-worker",
    defaultWardrobe: "office",
    family: "special",
  },
  kitchen: {
    label: "KITCHEN",
    background: "#f0d9a7",
    fog: "#e9d6b5",
    fogNear: 18,
    fogFar: 38,
    ambient: "#fff1d4",
    key: "#ffe1b2",
    ground: "#c9b99b",
    defaultCharacter: "chef",
    defaultWardrobe: "chef",
    family: "interior",
  },
  classroom: {
    label: "CLASSROOM",
    background: "#9bb6bd",
    fog: "#bdc9c5",
    fogNear: 18,
    fogFar: 38,
    ambient: "#e6f1ec",
    key: "#fff1d5",
    ground: "#c6b99c",
    defaultCharacter: "student",
    defaultWardrobe: "student",
    family: "interior",
  },
  office: {
    label: "OFFICE",
    background: "#617b98",
    fog: "#a8b5c2",
    fogNear: 20,
    fogFar: 42,
    ambient: "#d7e6f4",
    key: "#fff0d9",
    ground: "#6b7781",
    defaultCharacter: "office-worker",
    defaultWardrobe: "office",
    family: "interior",
  },
  laboratory: {
    label: "LABORATORY",
    background: "#7599a1",
    fog: "#b6cdd0",
    fogNear: 18,
    fogFar: 40,
    ambient: "#e0f2f1",
    key: "#f4ffff",
    ground: "#a9c0bf",
    defaultCharacter: "scientist",
    defaultWardrobe: "lab-coat",
    family: "interior",
  },
  "modern-city": {
    label: "MODERN CITY",
    background: "#76b4e5",
    fog: "#a8c9df",
    fogNear: 28,
    fogFar: 76,
    ambient: "#d9efff",
    key: "#fff1dc",
    ground: "#777b7c",
    defaultCharacter: "generic",
    defaultWardrobe: "casual",
    family: "exterior",
  },
  "medieval-village": {
    label: "MEDIEVAL VILLAGE",
    background: "#8eb4d1",
    fog: "#bdc6a9",
    fogNear: 22,
    fogFar: 58,
    ambient: "#d9e8ed",
    key: "#fff0d3",
    ground: "#9b8b62",
    defaultCharacter: "medieval",
    defaultWardrobe: "medieval",
    family: "exterior",
  },
  battlefield: {
    label: "BATTLEFIELD",
    background: "#7e8790",
    fog: "#a7a69a",
    fogNear: 14,
    fogFar: 48,
    ambient: "#c4c8c9",
    key: "#e9e2ce",
    ground: "#77715e",
    defaultCharacter: "soldier",
    defaultWardrobe: "uniform",
    family: "exterior",
  },
  bar: {
    label: "BAR / SALOON",
    background: "#291b24",
    fog: "#4d3038",
    fogNear: 13,
    fogFar: 34,
    ambient: "#d8a46e",
    key: "#ffcf93",
    ground: "#5b382c",
    defaultCharacter: "bartender",
    defaultWardrobe: "bartender",
    family: "interior",
  },
};

export const WORLD_ENVIRONMENTS = Object.keys(WORLD_KITS) as WorldEnvironment[];
