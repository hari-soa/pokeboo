import Image from "next/image";
import type { Pokemon } from "@/lib/pokeapi";
import { TYPE_COLORS, TYPE_GLOW } from "@/styles/typeColors";
import {
  CARD,
  CARD_BUTTON,
  CARD_SHEEN,
  CARD_HEADER,
  CARD_ID,
  TYPES_ROW,
  TYPE_BADGE,
  ART_WRAP,
  ART_GLOW,
  ART_IMAGE,
  ART_FALLBACK,
  CARD_NAME,
  STATS_ROW,
  STAT_VALUE,
  STAT_DIVIDER,
} from "@/styles/pokemonCard";

interface PokemonCardProps {
  pokemon: Pokemon;
  onSelect: (pokemon: Pokemon) => void;
}

function formatDexNumber(id: number): string {
  return `#${String(id).padStart(4, "0")}`;
}

function formatTenths(value: number): string {
  return (value / 10).toFixed(1);
}

export default function PokemonCard({
  pokemon,
  onSelect,
}: PokemonCardProps) {
  const primaryType = pokemon.types[0] || "normal";
  const glow = TYPE_GLOW[primaryType] || TYPE_GLOW.normal;

  return (
    <article className={`${CARD} ${glow}`}>
      <div className={CARD_SHEEN} />
      <div className={CARD_HEADER}>
        <span className={CARD_ID}>{formatDexNumber(pokemon.id)}</span>
        <div className={TYPES_ROW}>
          {pokemon.types.map((type) => (
            <span
              key={type}
              className={`${TYPE_BADGE} ${TYPE_COLORS[type] || TYPE_COLORS.normal}`}
            >
              {type}
            </span>
          ))}
        </div>
      </div>
      <div className={ART_WRAP}>
        <div className={ART_GLOW} />
        {pokemon.image ? (
          <Image
            src={pokemon.image}
            alt={pokemon.name}
            width={128}
            height={128}
            className={ART_IMAGE}
            unoptimized
          />
        ) : (
          <div className={ART_FALLBACK} />
        )}
      </div>
      <h2 className={CARD_NAME}>{pokemon.name.replace(/-/g, " ")}</h2>
      <div className={STATS_ROW}>
        <span>
          <span className={STAT_VALUE}>{formatTenths(pokemon.height)}</span> m
        </span>
        <span className={STAT_DIVIDER}>|</span>
        <span>
          <span className={STAT_VALUE}>{formatTenths(pokemon.weight)}</span> kg
        </span>
      </div>
      <button
        type="button"
        className={CARD_BUTTON}
        aria-label={`Show details of ${pokemon.name}`}
        onClick={() => onSelect(pokemon)}
      />
    </article>
  );
}
