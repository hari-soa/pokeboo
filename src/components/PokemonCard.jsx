function PokemonCard({ pokemon }) {
  return (
    <div className="pokemon-card">
      <span className="pokemon-id">#{String(pokemon.id).padStart(3, "0")}</span>

      <img src={pokemon.image} alt={pokemon.name} className="pokemon-image" />

      <h3 className="pokemon-name">{pokemon.name}</h3>

      <div className="types-container">
        {pokemon.types.map((type) => (
          <span key={type} className={`type-badge ${type}`}>
            {type}
          </span>
        ))}
      </div>
    </div>
  );
}

export default PokemonCard;
