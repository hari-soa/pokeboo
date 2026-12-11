"use client";

import Image from "next/image";
import { TYPE_COLORS, TYPE_GLOW } from "@/lib/typeColors";

export default function PokemonCard({ pokemon }) {
  const primaryType = pokemon.types[0] || "normal";
  const glow = TYPE_GLOW[primaryType] || TYPE_GLOW.normal;

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-4 shadow-lg ${glow} hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none" />

      <div className="relative flex items-start justify-between mb-2">
        <span className="text-xs font-mono font-semibold tracking-wider text-red-400">
          #{String(pokemon.id).padStart(4, "0")}
        </span>
        <div className="flex flex-wrap gap-1 justify-end">
          {pokemon.types.map((type) => (
            <span
              key={type}
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${TYPE_COLORS[type] || TYPE_COLORS.normal}`}
            >
              {type}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto mb-3 flex h-32 w-32 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/10 to-transparent scale-90 group-hover:scale-100 transition duration-300" />
        {pokemon.image ? (
          <Image
            src={pokemon.image}
            alt={pokemon.name}
            width={128}
            height={128}
            className="relative z-10 object-contain drop-shadow-lg transition duration-300 group-hover:scale-110"
            unoptimized
          />
        ) : (
          <div className="h-20 w-20 rounded-full bg-white/10" />
        )}
      </div>

      <h2 className="relative text-center text-lg font-semibold capitalize tracking-wide text-white">
        {pokemon.name.replace(/-/g, " ")}
      </h2>

      <div className="relative mt-3 flex justify-center gap-4 text-[11px] text-pokedex-muted">
        <span>
          <span className="text-white/80 font-medium">
            {(pokemon.height / 10).toFixed(1)}
          </span>{" "}
          m
        </span>
        <span className="text-white/20">|</span>
        <span>
          <span className="text-white/80 font-medium">
            {(pokemon.weight / 10).toFixed(1)}
          </span>{" "}
          kg
        </span>
      </div>
    </article>
  );
}
