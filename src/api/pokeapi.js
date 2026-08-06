export const get100PokemonList = async () => {
  try {
    const response = await fetch(
      "https://pokeapi.co/api/v2/pokemon?limit=100&offset=0",
    );
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Erreur lors de la récupération de la liste :", error);
  }
};

export const getPokemonDetails = async (url) => {
  try {
    const response = await fetch(url);
    const data = await response.json();

    return {
      id: data.id,
      name: data.name,
      image: data.sprites.other["official-artwork"].front_default,
      types: data.types.map((t) => t.type.name),
    };
  } catch (error) {
    console.error("Erreur lors de la récupération des détails :", error);
  }
};
