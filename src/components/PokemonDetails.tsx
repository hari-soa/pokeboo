"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import {
  getPokemonSpecies,
  type Pokemon,
  type PokemonSpecies,
} from "@/lib/pokeapi";
import { playCry } from "@/lib/cry";
import { TYPE_COLORS } from "@/styles/typeColors";
import { TYPE_BADGE } from "@/styles/pokemonCard";
import {
  DIALOG,
  FLIPPER,
  FACE,
  FRONT_FACE,
  BACK_FACE,
  TOP_BAR,
  NUMBER,
  NAME,
  GENUS,
  CLOSE_BUTTON,
  CRY_BUTTON,
  IMAGE_BUTTON,
  SCREEN,
  SPRITE_WRAP,
  SPRITE,
  PIXEL_SPRITE,
  TYPES,
  TABS,
  TAB,
  ACTIVE_TAB,
  PANEL,
  DESCRIPTION,
  SECTION_TITLE,
  ROW,
  CAPITALIZED,
  MUTED,
  STAT_ROW,
  STAT_NUMBER,
  STAT_TRACK,
  STAT_BAR,
} from "@/styles/pokemonDetails";

const TAB_NAMES = ["Info", "Stats", "Moves"];
const HIGHEST_STAT_VALUE = 255;

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Attack",
  "special-defense": "Sp. Defense",
  speed: "Speed",
};

function formatName(name: string) {
  return name.replace(/-/g, " ");
}

function InfoTab({
  pokemon,
  description,
}: {
  pokemon: Pokemon;
  description: string;
}) {
  return (
    <>
      <p className={DESCRIPTION}>{description}</p>
      <h3 className={SECTION_TITLE}>Profile</h3>
      <div className={ROW}>
        <span className={MUTED}>Height</span>
        <span>{(pokemon.height / 10).toFixed(1)} m</span>
      </div>
      <div className={ROW}>
        <span className={MUTED}>Weight</span>
        <span>{(pokemon.weight / 10).toFixed(1)} kg</span>
      </div>
      <h3 className={SECTION_TITLE}>Abilities</h3>
      {pokemon.abilities.map((ability) => (
        <div key={ability.name} className={ROW}>
          <span className={CAPITALIZED}>{formatName(ability.name)}</span>
          {ability.isHidden && <span className={MUTED}>Hidden</span>}
        </div>
      ))}
    </>
  );
}

function StatsTab({ pokemon }: { pokemon: Pokemon }) {
  let total = 0;

  for (const stat of pokemon.stats) {
    total += stat.value;
  }

  return (
    <>
      {pokemon.stats.map((stat) => (
        <div key={stat.name} className={STAT_ROW}>
          <span className={MUTED}>{STAT_LABELS[stat.name] || stat.name}</span>
          <span className={STAT_NUMBER}>{stat.value}</span>
          <div className={STAT_TRACK}>
            <div
              className={STAT_BAR}
              style={{ width: `${(stat.value / HIGHEST_STAT_VALUE) * 100}%` }}
            />
          </div>
        </div>
      ))}
      <div className={STAT_ROW}>
        <span className={MUTED}>Total</span>
        <span className={STAT_NUMBER}>{total}</span>
      </div>
    </>
  );
}

function MovesTab({ pokemon }: { pokemon: Pokemon }) {
  if (pokemon.moves.length === 0) {
    return <p className={MUTED}>No moves learned by level up.</p>;
  }

  return (
    <>
      {pokemon.moves.map((move) => (
        <div key={move.name} className={ROW}>
          <span className={CAPITALIZED}>{formatName(move.name)}</span>
          <span className={MUTED}>
            {move.level > 0 ? `Lv. ${move.level}` : "Evolution"}
          </span>
        </div>
      ))}
    </>
  );
}

interface PokemonDetailsProps {
  pokemon: Pokemon;
  onClose: () => void;
}

export default function PokemonDetails({
  pokemon,
  onClose,
}: PokemonDetailsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeTab, setActiveTab] = useState("Info");
  const [isAnimated, setIsAnimated] = useState(false);
  const [species, setSpecies] = useState<PokemonSpecies>({
    genus: "",
    description: "Loading description...",
  });

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    let isCancelled = false;

    async function loadSpecies() {
      try {
        const loadedSpecies = await getPokemonSpecies(pokemon.speciesId);

        if (!isCancelled) {
          setSpecies(loadedSpecies);
        }
      } catch {
        if (!isCancelled) {
          setSpecies({ genus: "", description: "Description unavailable." });
        }
      }
    }

    loadSpecies();

    return () => {
      isCancelled = true;
    };
  }, [pokemon.speciesId]);

  function closeDialog() {
    dialogRef.current?.close();
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      closeDialog();
    }
  }

  const showAnimatedImage = isAnimated || !pokemon.image;
  const sprite = showAnimatedImage ? pokemon.animatedImage : pokemon.image;
  const canSwitchImage = pokemon.image && pokemon.animatedImage;

  return (
    <dialog
      ref={dialogRef}
      className={DIALOG}
      aria-label={`${formatName(pokemon.name)} details`}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className={FLIPPER}>
        <div className={`${FACE} ${FRONT_FACE}`} aria-hidden="true">
          {pokemon.image && (
            <Image
              src={pokemon.image}
              alt=""
              width={192}
              height={192}
              unoptimized
            />
          )}
          <p className={NAME}>{formatName(pokemon.name)}</p>
        </div>

        <div className={`${FACE} ${BACK_FACE}`}>
          <div className={TOP_BAR}>
            <div>
              <p className={NUMBER}>#{String(pokemon.id).padStart(4, "0")}</p>
              <h2 className={NAME}>{formatName(pokemon.name)}</h2>
              <p className={GENUS}>{species.genus}</p>
            </div>
            <button type="button" className={CLOSE_BUTTON} onClick={closeDialog}>
              Close
            </button>
          </div>

          <div className={SCREEN}>
            {pokemon.cry && (
              <button
                type="button"
                className={CRY_BUTTON}
                onClick={() => playCry(pokemon.cry)}
              >
                Play cry
              </button>
            )}
            {canSwitchImage && (
              <button
                type="button"
                className={IMAGE_BUTTON}
                onClick={() => setIsAnimated(!isAnimated)}
              >
                {isAnimated ? "Show HD" : "Show animated"}
              </button>
            )}
            {sprite && (
              <div className={SPRITE_WRAP}>
                <Image
                  src={sprite}
                  alt={pokemon.name}
                  width={144}
                  height={144}
                  className={showAnimatedImage ? PIXEL_SPRITE : SPRITE}
                  unoptimized
                />
              </div>
            )}
            <div className={TYPES}>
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

          <div className={TABS}>
            {TAB_NAMES.map((tabName) => (
              <button
                key={tabName}
                type="button"
                className={tabName === activeTab ? ACTIVE_TAB : TAB}
                aria-pressed={tabName === activeTab}
                onClick={() => setActiveTab(tabName)}
              >
                {tabName}
              </button>
            ))}
          </div>

          <div className={PANEL}>
            {activeTab === "Info" && (
              <InfoTab pokemon={pokemon} description={species.description} />
            )}
            {activeTab === "Stats" && <StatsTab pokemon={pokemon} />}
            {activeTab === "Moves" && <MovesTab pokemon={pokemon} />}
          </div>
        </div>
      </div>
    </dialog>
  );
}
