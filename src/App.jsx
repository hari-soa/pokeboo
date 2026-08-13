import { useState, useEffect } from "react";
import { get100PokemonList, getPokemonDetails } from "./api/pokeapi";
import PokemonList from "./components/PokemonList";
import "./App.css";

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
        console.error("Loading error :", error);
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
    <div className="app-container">
      <h1 className="app-title">Pokedex</h1>

      {}
      {!loading && (
        <div className="search-container">
          <input
            type="text"
            placeholder="Search for a Pokemon by name..."
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      )}

      {loading ? (
        <p className="loading-text">Loading 100 Pokemon...</p>
      ) : filteredPokemon.length > 0 ? (
        <PokemonList pokemonList={filteredPokemon} />
      ) : (
        <p className="no-results">Pokemon not found for "{searchTerm}".</p>
      )}
    </div>
  );
}

export default App;
