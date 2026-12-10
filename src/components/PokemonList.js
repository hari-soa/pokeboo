import PokemonCard from "@/components/PokemonCard";
import { EMPTY_WRAP, EMPTY_SPINNER, EMPTY_TEXT, GRID } from "@/styles/pokemonList";

export default function PokemonList({ pokemonList }) {
  if (!pokemonList.length) {
    return (
      <div className={EMPTY_WRAP}>
        <div className={EMPTY_SPINNER} />
        <p className={EMPTY_TEXT}>No Pokemon match your search</p>
      </div>
    );
  }

  return (
    <div className={GRID}>
      {pokemonList.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} />
      ))}
    </div>
  );
}
