const BASE_URL = "https://pokeapi.co/api/v2";
const BATCH_SIZE = 40;

export type PokemonType =
  | "normal"
  | "fire"
  | "water"
  | "electric"
  | "grass"
  | "ice"
  | "fighting"
  | "poison"
  | "ground"
  | "flying"
  | "psychic"
  | "bug"
  | "rock"
  | "ghost"
  | "dragon"
  | "dark"
  | "steel"
  | "fairy";

export interface Pokemon {
  id: number;
  speciesId: number;
  name: string;
  image: string | null;
  types: PokemonType[];
  height: number;
  weight: number;
}

export type ProgressCallback = (loaded: number, total: number) => void;

interface NamedResource {
  name: string;
  url: string;
}

interface PokemonListResponse {
  count: number;
  results: NamedResource[];
}

interface PokemonDetailsResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  species: NamedResource;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };
  types: {
    type: {
      name: PokemonType;
    };
  }[];
}

async function fetchJson<ResponseBody>(
  url: string,
  errorMessage: string,
): Promise<ResponseBody> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(errorMessage);
  }

  return (await response.json()) as ResponseBody;
}

function getSpeciesId(speciesUrl: string): number {
  const urlSegments = speciesUrl.split("/").filter(Boolean);

  return Number(urlSegments[urlSegments.length - 1]);
}

export async function getPokemonList(): Promise<NamedResource[]> {
  const { count } = await fetchJson<PokemonListResponse>(
    `${BASE_URL}/pokemon?limit=1`,
    "Failed to fetch Pokemon count",
  );

  const { results } = await fetchJson<PokemonListResponse>(
    `${BASE_URL}/pokemon?limit=${count}&offset=0`,
    "Failed to fetch Pokemon list",
  );

  return results;
}

export async function getPokemonDetails(url: string): Promise<Pokemon> {
  const details = await fetchJson<PokemonDetailsResponse>(
    url,
    `Failed to fetch Pokemon details: ${url}`,
  );
  const officialArtwork =
    details.sprites.other?.["official-artwork"]?.front_default;

  return {
    id: details.id,
    speciesId: getSpeciesId(details.species.url),
    name: details.name,
    image: officialArtwork || details.sprites.front_default,
    types: details.types.map((entry) => entry.type.name),
    height: details.height,
    weight: details.weight,
  };
}

export async function getAllPokemonDetails(
  onProgress?: ProgressCallback,
): Promise<Pokemon[]> {
  const pokemonResources = await getPokemonList();
  const total = pokemonResources.length;
  const detailedPokemon: Pokemon[] = [];

  for (let start = 0; start < total; start += BATCH_SIZE) {
    const batch = pokemonResources.slice(start, start + BATCH_SIZE);
    const batchDetails = await Promise.all(
      batch.map((resource) => getPokemonDetails(resource.url)),
    );
    detailedPokemon.push(...batchDetails);
    onProgress?.(Math.min(detailedPokemon.length, total), total);
  }

  return detailedPokemon.sort((first, second) => first.id - second.id);
}
