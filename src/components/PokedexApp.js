"use client";

import { useEffect, useMemo, useState } from "react";
import { getAllPokemonDetails } from "@/lib/pokeapi";
import { REGIONS } from "@/lib/regions";
import SearchBar from "@/components/SearchBar";
import PokemonList from "@/components/PokemonList";
import {
  PAGE_SHELL,
  HEADER,
  BADGE,
  BADGE_DOT,
  TITLE,
  SUBTITLE,
  ERROR_BOX,
  LOADER_WRAP,
  SPINNER,
  LOADER_TEXT,
  PROGRESS_TRACK,
  PROGRESS_BAR,
  STICKY_SEARCH,
} from "@/styles/layout";

const PAGE_SIZE = 100;

export default function PokedexApp() {
  const [pokemonList, setPokemonList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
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
    const region = REGIONS.find(({ id }) => id === selectedRegion);

    return pokemonList.filter((pokemon) => {
      const matchesSearch =
        !term ||
        pokemon.name.toLowerCase().includes(term) ||
        String(pokemon.id).includes(term) ||
        String(pokemon.id).padStart(4, "0").includes(term);
      const matchesRegion =
        selectedRegion === "all" ||
        (region &&
          pokemon.speciesId >= region.firstDexNumber &&
          pokemon.speciesId <= region.lastDexNumber);

      return matchesSearch && matchesRegion;
    });
  }, [pokemonList, searchTerm, selectedRegion]);

  const visiblePokemon = filteredPokemon.slice(0, visibleCount);
  const progressPercent =
    progress.total > 0
      ? Math.round((progress.loaded / progress.total) * 100)
      : 0;

  return (
    <div className={PAGE_SHELL}>
      <header className={HEADER}>
        <div className={BADGE}>
          <span className={BADGE_DOT} />
          National Pokedex
        </div>
        <h1 className={TITLE}>Pokedex</h1>
        <p className={SUBTITLE}>Search by name or number.</p>
      </header>

      {error && <div className={ERROR_BOX}>{error}</div>}

      {loading ? (
        <div className={LOADER_WRAP}>
          <div className={SPINNER} />
          <p className={LOADER_TEXT}>
            Pokeboo loading...
            {progress.total > 0
              ? ` (${progress.loaded} / ${progress.total})`
              : "..."}
          </p>
          <div className={PROGRESS_TRACK}>
            <div
              className={PROGRESS_BAR}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      ) : (
        <>
          <div className={STICKY_SEARCH}>
            <SearchBar
              value={searchTerm}
              onChange={(value) => {
                setSearchTerm(value);
                setVisibleCount(PAGE_SIZE);
              }}
              regions={REGIONS}
              selectedRegion={selectedRegion}
              onRegionChange={(value) => {
                setSelectedRegion(value);
                setVisibleCount(PAGE_SIZE);
              }}
              total={filteredPokemon.length}
              visible={visiblePokemon.length}
            />
          </div>
          <PokemonList
            pokemonList={visiblePokemon}
            hasMore={visiblePokemon.length < filteredPokemon.length}
            onViewMore={() => setVisibleCount((count) => count + PAGE_SIZE)}
          />
        </>
      )}
    </div>
  );
}
