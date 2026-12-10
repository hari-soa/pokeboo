import { useState, useEffect } from "react";
import { get100PokemonList, getPokemonDetails } from "./api/pokeapi";
import PokemonList from "./components/PokemonList";
import SearchBar from "./components/SearchBar";
import {
  APP_CONTAINER,
  APP_TITLE,
  LOADING_TEXT,
  NO_RESULTS,
} from "./styles/app";

function App() {
  const [pokemonList, setPokemonList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllPokemon = async () => {
      try {
        setLoading(true);
        const initialList = await get100PokemonList();
        const detailedPokemonPromises = initialList.map((pokemon) =>
          getPokemonDetails(pokemon.url),
        );
        const detailedPokemon = await Promise.all(detailedPokemonPromises);
        detailedPokemon.sort((a, b) => a.id - b.id);
        setPokemonList(detailedPokemon);
      } catch (error) {
        console.error("Loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllPokemon();
  }, []);

  const filteredPokemon = pokemonList.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchTerm.toLowerCase().trim()),
  );

  return (
    <div style={APP_CONTAINER}>
      <h1 style={APP_TITLE}>Pokedex</h1>

      {!loading && (
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
      )}

      {loading ? (
        <p style={LOADING_TEXT}>Loading 100 Pokemon...</p>
      ) : filteredPokemon.length > 0 ? (
        <PokemonList pokemonList={filteredPokemon} />
      ) : (
        <p style={NO_RESULTS}>
          Pokemon not found for &quot;{searchTerm}&quot;.
        </p>
      )}
    </div>
  );
}

export default App;
