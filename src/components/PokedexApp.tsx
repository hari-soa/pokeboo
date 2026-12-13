"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  getAllPokemonDetails,
  getFrenchNames,
  type Pokemon,
} from "@/lib/pokeapi";
import { REGIONS } from "@/lib/regions";
import { playCry } from "@/lib/cry";
import SearchBar from "@/components/SearchBar";
import PokemonList from "@/components/PokemonList";
import PokemonDetails from "@/components/PokemonDetails";
import {
  PAGE_SHELL,
  HEADER,
  LOGO,
  BADGE,
  BADGE_DOT,
  TITLE,
  ERROR_BOX,
  LOADER_WRAP,
  SPINNER,
  LOADER_TEXT,
  PROGRESS_TRACK,
  PROGRESS_BAR,
  STICKY_SEARCH,
} from "@/styles/layout";

const PAGE_SIZE = 100;

function simplifyText(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function matchesSearch(
  pokemon: Pokemon,
  searchTerm: string,
  frenchName: string,
) {
  const term = simplifyText(searchTerm).trim();
  const englishName = simplifyText(pokemon.name);
  const number = String(pokemon.id).padStart(4, "0");

  return (
    englishName.includes(term) ||
    simplifyText(frenchName).includes(term) ||
    number.includes(term)
  );
}

function matchesRegion(pokemon: Pokemon, regionId: string) {
  if (regionId === "all") {
    return true;
  }

  const region = REGIONS.find((item) => item.id === regionId);

  if (!region) {
    return false;
  }

  return (
    pokemon.speciesId >= region.firstDexNumber &&
    pokemon.speciesId <= region.lastDexNumber
  );
}

function LoadingScreen({ loaded, total }: { loaded: number; total: number }) {
  let message = "PokeBoo loading......";
  let percent = 0;

  if (total > 0) {
    message = `PokeBoo loading... (${loaded} / ${total})`;
    percent = Math.round((loaded / total) * 100);
  }

  return (
    <div className={LOADER_WRAP}>
      <div className={SPINNER} />
      <p className={LOADER_TEXT}>{message}</p>
      <div className={PROGRESS_TRACK}>
        <div className={PROGRESS_BAR} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export default function PokedexApp() {
  const [allPokemon, setAllPokemon] = useState<Pokemon[]>([]);
  const [frenchNames, setFrenchNames] = useState<Record<number, string>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isLoading, setIsLoading] = useState(true);
  const [loadedCount, setLoadedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);

  useEffect(() => {
    let isCancelled = false;

    function updateProgress(loaded: number, total: number) {
      if (!isCancelled) {
        setLoadedCount(loaded);
        setTotalCount(total);
      }
    }

    async function loadPokemon() {
      try {
        const pokemon = await getAllPokemonDetails(updateProgress);

        if (!isCancelled) {
          setAllPokemon(pokemon);
        }
      } catch (error) {
        if (!isCancelled) {
          if (error instanceof Error && error.message) {
            setErrorMessage(error.message);
          } else {
            setErrorMessage("Failed to load Pokemon data");
          }
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadPokemon();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    async function loadFrenchNames() {
      try {
        setFrenchNames(await getFrenchNames());
      } catch {
        setFrenchNames({});
      }
    }

    loadFrenchNames();
  }, []);

  function handleSearchChange(newSearchTerm: string) {
    setSearchTerm(newSearchTerm);
    setVisibleCount(PAGE_SIZE);
  }

  function handleRegionChange(newRegion: string) {
    setSelectedRegion(newRegion);
    setVisibleCount(PAGE_SIZE);
  }

  function handleViewMore() {
    setVisibleCount(visibleCount + PAGE_SIZE);
  }

  function handleSelect(pokemon: Pokemon) {
    playCry(pokemon.cry);
    setSelectedPokemon(pokemon);
  }

  const filteredPokemon = allPokemon.filter(
    (pokemon) =>
      matchesSearch(pokemon, searchTerm, frenchNames[pokemon.speciesId] || "") &&
      matchesRegion(pokemon, selectedRegion),
  );
  const visiblePokemon = filteredPokemon.slice(0, visibleCount);
  const hasMore = visiblePokemon.length < filteredPokemon.length;

  return (
    <div className={PAGE_SHELL}>
      <header className={HEADER}>
        <Image
          src="/icon.png"
          alt="PokeBoo logo"
          width={80}
          height={80}
          className={LOGO}
          priority
          unoptimized
        />
        <div className={BADGE}>
          <span className={BADGE_DOT} />
          National Pokedex
        </div>
        <h1 className={TITLE}>PokeBoo</h1>
      </header>

      {errorMessage && <div className={ERROR_BOX}>{errorMessage}</div>}

      {isLoading ? (
        <LoadingScreen loaded={loadedCount} total={totalCount} />
      ) : (
        <>
          <div className={STICKY_SEARCH}>
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
              selectedRegion={selectedRegion}
              onRegionChange={handleRegionChange}
            />
          </div>
          <PokemonList
            pokemonList={visiblePokemon}
            hasMore={hasMore}
            onViewMore={handleViewMore}
            onSelect={handleSelect}
          />
        </>
      )}

      {selectedPokemon && (
        <PokemonDetails
          pokemon={selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
        />
      )}
    </div>
  );
}
