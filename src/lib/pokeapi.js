const BASE_URL = "https://pokeapi.co/api/v2";

export async function getPokemonList() {
  const countResponse = await fetch(`${BASE_URL}/pokemon?limit=1`);
  if (!countResponse.ok) {
    throw new Error("Failed to fetch Pokemon count");
  }
  const { count } = await countResponse.json();

  const response = await fetch(`${BASE_URL}/pokemon?limit=${count}&offset=0`);
  if (!response.ok) {
    throw new Error("Failed to fetch Pokemon list");
  }
  const data = await response.json();
  return data.results;
}

export async function getPokemonDetails(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch Pokemon details: ${url}`);
  }
  const data = await response.json();
  return {
    id: data.id,
    speciesId: Number(data.species.url.split("/").filter(Boolean).pop()),
    name: data.name,
    image:
      data.sprites.other?.["official-artwork"]?.front_default ||
      data.sprites.front_default,
    types: data.types.map((entry) => entry.type.name),
    height: data.height,
    weight: data.weight,
  };
}

export async function getAllPokemonDetails(onProgress) {
  const list = await getPokemonList();
  const batchSize = 40;
  const detailed = [];
  const total = list.length;

  for (let i = 0; i < list.length; i += batchSize) {
    const batch = list.slice(i, i + batchSize);
    const results = await Promise.all(
      batch.map((pokemon) => getPokemonDetails(pokemon.url)),
    );
    detailed.push(...results);
    if (typeof onProgress === "function") {
      onProgress(Math.min(detailed.length, total), total);
    }
  }

  detailed.sort((a, b) => a.id - b.id);
  return detailed;
}
