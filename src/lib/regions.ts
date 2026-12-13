export type RegionId =
  | "kanto"
  | "johto"
  | "hoenn"
  | "sinnoh"
  | "unova"
  | "kalos"
  | "alola"
  | "galar"
  | "hisui"
  | "paldea";

export type RegionFilter = RegionId | "all";

export interface Region {
  id: RegionId;
  name: string;
  firstDexNumber: number;
  lastDexNumber: number;
}

export const REGIONS: readonly Region[] = [
  { id: "kanto", name: "Kanto", firstDexNumber: 1, lastDexNumber: 151 },
  { id: "johto", name: "Johto", firstDexNumber: 152, lastDexNumber: 251 },
  { id: "hoenn", name: "Hoenn", firstDexNumber: 252, lastDexNumber: 386 },
  { id: "sinnoh", name: "Sinnoh", firstDexNumber: 387, lastDexNumber: 493 },
  { id: "unova", name: "Unova", firstDexNumber: 494, lastDexNumber: 649 },
  { id: "kalos", name: "Kalos", firstDexNumber: 650, lastDexNumber: 721 },
  { id: "alola", name: "Alola", firstDexNumber: 722, lastDexNumber: 809 },
  { id: "galar", name: "Galar", firstDexNumber: 810, lastDexNumber: 898 },
  { id: "hisui", name: "Hisui", firstDexNumber: 899, lastDexNumber: 905 },
  { id: "paldea", name: "Paldea", firstDexNumber: 906, lastDexNumber: 1025 },
];
