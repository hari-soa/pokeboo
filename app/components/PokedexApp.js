"use client";

import { useEffect, useMemo, useState } from "react";
import { getAllPokemonDetails } from "@/lib/pokeapi";
import SearchBar from "./SearchBar";
import PokemonList from "./PokemonList";

export default function PokedexApp() {
  const [pokemonList, setPokemonList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState({ loaded: 0, total: 0 });
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getAllPokemonDetails((loaded, total) => {
          if (!cancelled) {
            setProgress({ loaded, total });
          }
        });
        if (!cancelled) {
          setPokemonList(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err?.message || "Failed to load Pokemon data");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredPokemon = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return pokemonList;
    return pokemonList.filter(
      (pokemon) =>
        pokemon.name.toLowerCase().includes(term) ||
        String(pokemon.id).includes(term) ||
        String(pokemon.id).padStart(4, "0").includes(term),
    );
  }, [pokemonList, searchTerm]);

  const progressPercent =
    progress.total > 0
      ? Math.round((progress.loaded / progress.total) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-red-400">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          National Pokedex
        </div>
        <h1 className="bg-gradient-to-r from-white via-white to-red-300 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl">
          Pokedex
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-pokedex-muted">
          Browse the complete National Dex with official artwork, type badges,
          and instant search.
        </p>
      </header>

      {error && (
        <div className="mx-auto mb-8 max-w-md rounded-2xl border border-red-500/30 bg-red-500/10 px-6 py-5 text-center text-red-300">
          {error}
        </div>
      )}

      {loading ? (
        <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-20">
          <div className="h-14 w-14 rounded-full border-4 border-red-500/30 border-t-red-500 animate-spin" />
          <p className="text-pokedex-muted">
            Loading National Dex
            {progress.total > 0
              ? ` (${progress.loaded} / ${progress.total})`
              : "..."}
          </p>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-red-600 to-amber-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      ) : (
        <>
          <div className="sticky top-0 z-20 -mx-4 mb-10 bg-gradient-to-b from-pokedex-dark via-pokedex-dark/95 to-transparent px-4 pb-6 pt-2 backdrop-blur-md sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
            <SearchBar
              value={searchTerm}
              onChange={setSearchTerm}
              total={pokemonList.length}
              filtered={filteredPokemon.length}
            />
          </div>
          <PokemonList pokemonList={filteredPokemon} />
        </>
      )}
    </div>
  );
}
