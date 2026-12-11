# Pokedex

A modern National Pokedex built with **Next.js** and **Tailwind CSS**. It loads the complete Pokemon catalog from [PokeAPI](https://pokeapi.co/), with official artwork, type badges, height and weight, and instant client-side search.

## Features

- **Full National Dex**: Fetches every Pokemon available from PokeAPI (no hard-coded limit of 100)
- **Batched loading**: Detail requests run in batches of 40 with a live progress bar
- **Instant search**: Filter by name or Pokedex number without extra network calls
- **Region filter**: Browse Pokémon introduced in Kanto, Johto, Hoenn, Sinnoh, Unova, Kalos, Alola, Galar, Hisui, or Paldea
- **View more**: Displays up to 100 Pokemon at a time, with search across the full catalog
- **Type badges**: Color-coded badges for every official type
- **Responsive grid**: Adaptive layout from 2 to 6 columns
- **Polished UI**: Dark theme, gradient accents, glass-style cards, sticky search bar

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI**: [React](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with class constants in `src/styles`
- **API**: [PokeAPI](https://pokeapi.co/)
- **Images**: `next/image` with remote GitHub sprite host

## Project Structure

```text
src/
├── app/
│   ├── layout.js
│   └── page.js
├── components/
│   ├── PokedexApp.js
│   ├── PokemonCard.js
│   ├── PokemonList.js
│   └── SearchBar.js
├── lib/
│   └── pokeapi.js
└── styles/
    ├── globals.css
    ├── layout.js
    ├── pokemonCard.js
    ├── pokemonList.js
    ├── searchBar.js
    └── typeColors.js
```

## Getting Started

### Prerequisites

- Node.js 18 or later

### Installation

```bash
git clone https://github.com/hari-soa/pokedex.git
cd pokedex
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
| `npm run lint` | Run the Next.js linter |

## Data Notes

- Catalog size is resolved dynamically from PokeAPI (`count`), then all entries are requested
- Detail requests are batched (40 at a time), sorted by official id, and reported via a progress callback
- Region filters use each Pokémon species' National Pokédex number
- Search runs entirely on the client against the loaded catalog
