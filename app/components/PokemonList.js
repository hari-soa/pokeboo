"use client";

import PokemonCard from "./PokemonCard";

export default function PokemonList({ pokemonList }) {
  if (!pokemonList.length) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="mb-4 h-16 w-16 rounded-full border-4 border-red-500/40 border-t-red-500 animate-spin" />
        <p className="text-pokedex-muted text-lg">No Pokemon match your search</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-5">
      {pokemonList.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} />
      ))}
    </div>
  );
}
