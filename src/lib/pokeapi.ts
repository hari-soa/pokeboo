const BASE_URL = "https://pokeapi.co/api/v2";
const GRAPHQL_URL = "https://graphql.pokeapi.co/v1beta2";
const FRENCH_NAMES_QUERY = `
  query {
    pokemonspeciesname(where: { language_id: { _eq: 5 } }) {
      name
      pokemon_species_id
    }
  }
`;
const BATCH_SIZE = 40;
const ALWAYS_CHECK: RequestInit = { cache: "no-cache" };

export interface PokemonStat {
  name: string;
  value: number;
}

export interface PokemonAbility {
  name: string;
  isHidden: boolean;
}

export interface PokemonMove {
  name: string;
  level: number;
}

export interface PokemonSpecies {
  genus: string;
  description: string;
}

export interface Pokemon {
  id: number;
  speciesId: number;
  name: string;
  image: string | null;
  types: string[];
  height: number;
  weight: number;
  animatedImage: string | null;
  cry: string | null;
  stats: PokemonStat[];
  abilities: PokemonAbility[];
  moves: PokemonMove[];
}

interface PokemonLink {
  url: string;
}

interface ApiStat {
  base_stat: number;
  stat: { name: string };
}

interface ApiAbility {
  is_hidden: boolean;
  ability: { name: string };
}

interface ApiMove {
  move: { name: string };
  version_group_details: {
    level_learned_at: number;
    move_learn_method: { name: string };
  }[];
}

interface ApiFlavorText {
  flavor_text: string;
  language: { name: string };
}

interface ApiSpeciesName {
  name: string;
  pokemon_species_id: number;
}

interface ApiGenus {
  genus: string;
  language: { name: string };
}

async function getPokemonCount() {
  const response = await fetch(`${BASE_URL}/pokemon?limit=1`, ALWAYS_CHECK);

  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon count");
  }

  const data = await response.json();
  return data.count;
}

export async function getPokemonLinks(): Promise<PokemonLink[]> {
  const count = await getPokemonCount();
  const response = await fetch(
    `${BASE_URL}/pokemon?limit=${count}&offset=0`,
    ALWAYS_CHECK,
  );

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

function getLevelUpMoves(apiMoves: ApiMove[]) {
  const moves: PokemonMove[] = [];

  for (const apiMove of apiMoves) {
    const levelUpDetails = apiMove.version_group_details.filter(
      (detail) => detail.move_learn_method.name === "level-up",
    );
    const latestDetail = levelUpDetails[levelUpDetails.length - 1];

    if (latestDetail) {
      moves.push({
        name: apiMove.move.name,
        level: latestDetail.level_learned_at,
      });
    }
  }

  moves.sort((first, second) => first.level - second.level);
  return moves;
}

async function getPokemonDetails(url: string): Promise<Pokemon> {
  const response = await fetch(url, ALWAYS_CHECK);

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
    animatedImage: data.sprites.other?.showdown?.front_default || null,
    cry: data.cries?.latest || null,
    stats: data.stats.map((item: ApiStat) => ({
      name: item.stat.name,
      value: item.base_stat,
    })),
    abilities: data.abilities.map((item: ApiAbility) => ({
      name: item.ability.name,
      isHidden: item.is_hidden,
    })),
    moves: getLevelUpMoves(data.moves),
  };
}

export async function getPokemonSpecies(
  speciesId: number,
): Promise<PokemonSpecies> {
  const response = await fetch(
    `${BASE_URL}/pokemon-species/${speciesId}`,
    ALWAYS_CHECK,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon description");
  }

  const data = await response.json();
  const englishGenus = data.genera.find(
    (item: ApiGenus) => item.language.name === "en",
  );
  const englishTexts = data.flavor_text_entries.filter(
    (item: ApiFlavorText) => item.language.name === "en",
  );
  const latestText = englishTexts[englishTexts.length - 1];

  return {
    genus: englishGenus ? englishGenus.genus : "",
    description: latestText
      ? latestText.flavor_text.replace(/\s+/g, " ")
      : "No description available.",
  };
}

export async function getAllPokemonDetails(
  links: PokemonLink[],
  onProgress: (loaded: number, total: number) => void,
) {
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

export async function getFrenchNames() {
  const response = await fetch(GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: FRENCH_NAMES_QUERY }),
  });

  if (!response.ok) {
    throw new Error("Failed to fetch French Pokemon names");
  }

  const { data } = await response.json();
  const frenchNames: Record<number, string> = {};

  data.pokemonspeciesname.forEach((item: ApiSpeciesName) => {
    frenchNames[item.pokemon_species_id] = item.name;
  });

  return frenchNames;
}
