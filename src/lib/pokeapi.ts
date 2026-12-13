const BASE_URL = "https://pokeapi.co/api/v2";
const BATCH_SIZE = 40;

export interface Pokemon {
  id: number;
  speciesId: number;
  name: string;
  image: string | null;
  types: string[];
  height: number;
  weight: number;
}

interface PokemonLink {
  url: string;
}

async function getPokemonCount() {
  const response = await fetch(`${BASE_URL}/pokemon?limit=1`);

  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon count");
  }

  const data = await response.json();
  return data.count;
}

async function getPokemonLinks(): Promise<PokemonLink[]> {
  const count = await getPokemonCount();
  const response = await fetch(`${BASE_URL}/pokemon?limit=${count}&offset=0`);

  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon list");
  }

  const data = await response.json();
  return data.results;
}

function getIdFromUrl(url: string) {
  const parts = url.split("/").filter(Boolean);
  const lastPart = parts[parts.length - 1];
  return Number(lastPart);
}

async function getPokemonDetails(url: string): Promise<Pokemon> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon details: ${url}`);
  }

  const data = await response.json();
  const officialArtwork = data.sprites.other?.["official-artwork"]?.front_default;

  return {
    id: data.id,
    speciesId: getIdFromUrl(data.species.url),
    name: data.name,
    image: officialArtwork || data.sprites.front_default,
    types: data.types.map((item: { type: { name: string } }) => item.type.name),
    height: data.height,
    weight: data.weight,
  };
}

export async function getAllPokemonDetails(
  onProgress: (loaded: number, total: number) => void,
) {
  const links = await getPokemonLinks();
  const allPokemon: Pokemon[] = [];

  for (let start = 0; start < links.length; start += BATCH_SIZE) {
    const batch = links.slice(start, start + BATCH_SIZE);
    const batchPokemon = await Promise.all(
      batch.map((link) => getPokemonDetails(link.url)),
    );

    allPokemon.push(...batchPokemon);
    onProgress(allPokemon.length, links.length);
  }

  allPokemon.sort((first, second) => first.id - second.id);
  return allPokemon;
}
