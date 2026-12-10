import PokemonCard from "./PokemonCard";
import { POKEDEX_GRID } from "../styles/pokemonList";

function PokemonList({ pokemonList }) {
  return (
    <div style={POKEDEX_GRID}>
      {pokemonList.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} />
      ))}
    </div>
  );
}

export default PokemonList;
