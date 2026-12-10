import { useState } from "react";
import {
  POKEMON_CARD,
  POKEMON_CARD_HOVER,
  POKEMON_ID,
  POKEMON_IMAGE,
  POKEMON_NAME,
  TYPES_CONTAINER,
  getTypeBadgeStyle,
} from "../styles/pokemonCard";

function PokemonCard({ pokemon }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{
        ...POKEMON_CARD,
        ...(isHovered ? POKEMON_CARD_HOVER : {}),
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span style={POKEMON_ID}>#{String(pokemon.id).padStart(3, "0")}</span>
      <img
        src={pokemon.image}
        alt={pokemon.name}
        style={POKEMON_IMAGE}
      />
      <h3 style={POKEMON_NAME}>{pokemon.name}</h3>
      <div style={TYPES_CONTAINER}>
        {pokemon.types.map((type) => (
          <span key={type} style={getTypeBadgeStyle(type)}>
            {type}
          </span>
        ))}
      </div>
    </div>
  );
}

export default PokemonCard;
