import PokemonCard from "@/components/PokemonCard";
import type { Pokemon } from "@/lib/pokeapi";
import {
  EMPTY_WRAP,
  EMPTY_TEXT,
  GRID,
  VIEW_MORE_BUTTON,
} from "@/styles/pokemonList";

interface PokemonListProps {
  pokemonList: Pokemon[];
  hasMore: boolean;
  onViewMore: () => void;
}

export default function PokemonList({
  pokemonList,
  hasMore,
  onViewMore,
}: PokemonListProps) {
  if (!pokemonList.length) {
    return (
      <div className={EMPTY_WRAP}>
        <p className={EMPTY_TEXT}>No Pokemon match your search</p>
      </div>
    );
  }

  return (
    <>
      <div className={GRID}>
        {pokemonList.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
      {hasMore && (
        <div className="mt-10 text-center">
          <button type="button" className={VIEW_MORE_BUTTON} onClick={onViewMore}>
            View more
          </button>
        </div>
      )}
    </>
  );
}
