import type { GenerationName } from "./icons";

export type RegionName =
  | "kanto"
  | "johto"
  | "hoenn"
  | "sinnoh"
  | "unova"
  | "kalos"
  | "alola"
  | "galar"
  | "paldea";

export type RegionData = {
  name: string;
  baseUrl: string;
  generationIcons: GenerationName;
};

export type Region = Record<RegionName, RegionData>;
