import { useEffect, useState } from "react";
import {
  getAllPokemonDetails,
  getFrenchNames,
  getPokemonLinks,
  getPokemonSpecies,
  type Pokemon,
  type PokemonSpecies,
} from "@/lib/pokeapi";
import { downloadMedia } from "@/lib/offlineMedia";
import { readData, saveData } from "@/lib/storage";

const ONE_DAY = 24 * 60 * 60 * 1000;
const SPECIES_PER_BATCH = 40;

interface SavedPokemon {
  updatedAt: number;
  pokemon: Pokemon[];
}

type SpeciesList = Record<number, PokemonSpecies>;
type FrenchNames = Record<number, string>;

let isUpdating = false;

export function usePokedexData() {
  const [allPokemon, setAllPokemon] = useState<Pokemon[]>([]);
  const [speciesList, setSpeciesList] = useState<SpeciesList>({});
  const [frenchNames, setFrenchNames] = useState<FrenchNames>({});
  const [isLoading, setIsLoading] = useState(true);
  const [loadedCount, setLoadedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [offlineStatus, setOfflineStatus] = useState("");

  useEffect(() => {
    function updateProgress(loaded: number, total: number) {
      setLoadedCount(loaded);
      setTotalCount(total);
    }

    async function updateFrenchNames() {
      try {
        const names = await getFrenchNames();
        setFrenchNames(names);
        await saveData("frenchNames", names);
      } catch {
        setOfflineStatus("French names could not be updated.");
      }
    }

    async function updateSpecies(pokemon: Pokemon[], mustRefresh: boolean) {
      const species = (await readData<SpeciesList>("species")) || {};
      const allIds = [...new Set(pokemon.map((item) => item.speciesId))];
      const ids = mustRefresh ? allIds : allIds.filter((id) => !species[id]);

      for (let start = 0; start < ids.length; start += SPECIES_PER_BATCH) {
        const batch = ids.slice(start, start + SPECIES_PER_BATCH);

        await Promise.all(
          batch.map(async (id) => {
            species[id] = await getPokemonSpecies(id);
          }),
        );

        setSpeciesList({ ...species });
        await saveData("species", species);
        setOfflineStatus(
          `Saving descriptions (${start + batch.length} / ${ids.length})`,
        );
      }
    }

    async function updateMedia(pokemon: Pokemon[]) {
      const urls = pokemon
        .flatMap((item) => [item.image, item.animatedImage, item.cry])
        .filter((url) => url !== null);

      const failedCount = await downloadMedia(urls, (loaded, total) => {
        setOfflineStatus(`Saving images and cries (${loaded} / ${total})`);
      });

      if (failedCount > 0) {
        setOfflineStatus("Some files are missing. They will be retried later.");
      } else {
        setOfflineStatus("Ready for offline use");
      }
    }

    async function showSavedData() {
      const saved = await readData<SavedPokemon>("pokemon");

      if (saved) {
        setAllPokemon(saved.pokemon);
        setSpeciesList((await readData<SpeciesList>("species")) || {});
        setFrenchNames((await readData<FrenchNames>("frenchNames")) || {});
        setIsLoading(false);
      }

      return saved;
    }

    async function updatePokedex() {
      if (isUpdating) {
        return;
      }

      isUpdating = true;
      let saved: SavedPokemon | undefined;

      try {
        saved = await showSavedData();

        if (!navigator.onLine) {
          if (saved) {
            setOfflineStatus("Offline: showing saved data");
          } else {
            setErrorMessage("Connect to the internet once to save the Pokedex.");
          }
          return;
        }

        await navigator.storage?.persist?.();

        const links = await getPokemonLinks();
        const isOutdated =
          !saved ||
          saved.pokemon.length !== links.length ||
          Date.now() - saved.updatedAt > ONE_DAY;
        let pokemon = saved?.pokemon || [];

        if (isOutdated) {
          pokemon = await getAllPokemonDetails(links, (loaded, total) => {
            updateProgress(loaded, total);

            if (saved) {
              setOfflineStatus(`Updating Pokemon (${loaded} / ${total})`);
            }
          });
          setAllPokemon(pokemon);
          setErrorMessage("");
          setIsLoading(false);
          await updateFrenchNames();
          await saveData("pokemon", { updatedAt: Date.now(), pokemon });
        }

        await updateSpecies(pokemon, isOutdated);
        await updateMedia(pokemon);
      } catch (error) {
        if (saved) {
          setOfflineStatus("Update incomplete. It will be retried later.");
        } else if (error instanceof Error && error.message) {
          setErrorMessage(error.message);
        } else {
          setErrorMessage("Failed to load Pokemon data");
        }
      } finally {
        setIsLoading(false);
        isUpdating = false;
      }
    }

    updatePokedex();
    window.addEventListener("online", updatePokedex);

    return () => window.removeEventListener("online", updatePokedex);
  }, []);

  return {
    allPokemon,
    speciesList,
    frenchNames,
    isLoading,
    loadedCount,
    totalCount,
    errorMessage,
    offlineStatus,
  };
}
