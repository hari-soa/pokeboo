import PokemonCard from "./PokemonCard";

function PokemonList({ pokemonList }) {
  return (
    <div className="pokedex-grid">
      {pokemonList.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} />
      ))}
    </div>
  );
}

export default PokemonList;
