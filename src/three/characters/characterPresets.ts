import {
  CharacterBuild,
  CharacterFacialHair,
  CharacterGlasses,
  CharacterHairStyle,
  CharacterOutfit,
} from "./paintStickman";

export type CharacterPresetName =
  | "narrator"
  | "analyst"
  | "researcher"
  | "authority"
  | "student";

export type CharacterStylePreset = {
  build: CharacterBuild;
  skinColor: string;
  jacketColor: string;
  pantsColor: string;
  accentColor: string;
  hairColor: string;
  hairStyle: CharacterHairStyle;
  facialHair: CharacterFacialHair;
  glasses: CharacterGlasses;
  outfit: CharacterOutfit;
};

/**
 * Starting points for recurring OS.Realitas roles.
 * Every field can be overridden by StickmanCharacter props.
 */
export const CHARACTER_PRESETS: Record<CharacterPresetName, CharacterStylePreset> = {
  narrator: {
    build: "adult",
    skinColor: "#f5c9a0",
    jacketColor: "#f2eee6",
    pantsColor: "#3d4440",
    accentColor: "#d9ad42",
    hairColor: "#4b342f",
    hairStyle: "short",
    facialHair: "none",
    glasses: "none",
    outfit: "basic",
  },
  analyst: {
    build: "adult",
    skinColor: "#ecd0b6",
    jacketColor: "#39485b",
    pantsColor: "#252d39",
    accentColor: "#d8b96d",
    hairColor: "#241f21",
    hairStyle: "side-part",
    facialHair: "stubble",
    glasses: "rectangular",
    outfit: "suit",
  },
  researcher: {
    build: "adult",
    skinColor: "#ffe2c2",
    jacketColor: "#e8e4dc",
    pantsColor: "#34475a",
    accentColor: "#6687a0",
    hairColor: "#43342a",
    hairStyle: "messy",
    facialHair: "beard",
    glasses: "round",
    outfit: "lab-coat",
  },
  authority: {
    build: "stout",
    skinColor: "#c99067",
    jacketColor: "#273847",
    pantsColor: "#1f2832",
    accentColor: "#caa35d",
    hairColor: "#211f20",
    hairStyle: "short",
    facialHair: "mustache",
    glasses: "none",
    outfit: "uniform",
  },
  student: {
    build: "kid",
    skinColor: "#f5c9a0",
    jacketColor: "#d8e4f0",
    pantsColor: "#3d4440",
    accentColor: "#e7bd42",
    hairColor: "#7b4b2a",
    hairStyle: "messy",
    facialHair: "none",
    glasses: "round",
    outfit: "hoodie",
  },
};
