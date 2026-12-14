# PokeBoo

A modern National Pokedex built with **React**, **TypeScript**, **Next.js** and **Tailwind CSS**. It loads the complete Pokemon catalog from [PokeAPI](https://pokeapi.co/), with official artwork, type badges, height and weight, and instant client-side search.

## Features

- **Full National Dex**: Fetches every Pokemon available from PokeAPI (no hard-coded limit of 100)
- **Batched loading**: Detail requests run in batches of 40 with a live progress bar
- **Instant search**: Filter by English name, French name or Pokedex number, with or without accents
- **Region filter**: Browse Pokémon introduced in Kanto, Johto, Hoenn, Sinnoh, Unova, Kalos, Alola, Galar, Hisui, or Paldea
- **View more**: Displays up to 100 Pokemon at a time, with search across the full catalog
- **Pokemon details**: Click a card to flip it open with an animated sprite, description, base stats, abilities and level up moves
- **Cries**: Hear the Pokemon cry as soon as you click its card, and replay it from the details view
- **Offline mode**: After one visit online, the app, Pokemon data, images and cries are saved on the device
- **Automatic updates**: New Pokemon are downloaded the next time the app opens online, and saved data is refreshed daily
- **Type badges**: Color-coded badges for every official type
- **Responsive grid**: Adaptive layout from 2 to 6 columns
- **Polished UI**: Dark theme, gradient accents, glass-style cards, sticky search bar

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI**: [React](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (strict mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with class constants in `src/styles`
- **API**: [PokeAPI](https://pokeapi.co/)
- **Images**: `next/image` with remote GitHub sprite host

## Project Structure

```text
src/
├── app/
│   ├── apple-icon.png
│   ├── favicon.ico
│   ├── icon.png
│   ├── icon1.png
│   ├── icon2.png
│   ├── icon3.png
│   ├── layout.tsx
│   ├── manifest.ts
│   ├── page.tsx
│   └── sw.ts
├── components/
│   ├── PokedexApp.tsx
│   ├── PokemonCard.tsx
│   ├── PokemonDetails.tsx
│   ├── PokemonList.tsx
│   └── SearchBar.tsx
├── lib/
│   ├── cry.ts
│   ├── offlineMedia.ts
│   ├── pokeapi.ts
│   ├── regions.ts
│   ├── storage.ts
│   └── usePokedexData.ts
└── styles/
    ├── globals.css
    ├── layout.ts
    ├── pokemonCard.ts
    ├── pokemonDetails.ts
    ├── pokemonList.ts
    ├── searchBar.ts
    └── typeColors.ts
```

## Getting Started

### Prerequisites

- Node.js 18 or later

### Installation

```bash
git clone https://github.com/hari-soa/pokeboo.git
cd pokeboo
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production

```bash
npm run build
npm start
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | Check TypeScript types without emitting files |

## Data Notes

- Catalog size is resolved dynamically from PokeAPI (`count`), then all entries are requested
- Detail requests are batched (40 at a time), sorted by official id, and reported via a progress callback
- Region filters use each Pokémon species' National Pokédex number
- Search runs entirely on the client against the loaded catalog
- Data is saved in IndexedDB; images and cries are saved in the Cache Storage
- Offline mode needs a production build served over HTTPS or on localhost
- French names come from one request to the PokeAPI GraphQL endpoint; if it fails, search still works in English
