# React Pokédex

A clean, responsive, and light-weight Pokédex web application built with **React** and **Vite**. It displays the first 100 Pokémon fetched directly from the [PokéAPI](https://pokeapi.co/), sorted in official index order with high-resolution artwork, type badges, and real-time search functionality.

## Features

- **100 Pokémon List**: Fetches and displays the first generation/100 Pokémon from PokéAPI.
- **Strict Index Ordering**: Guaranteed ordering from `#001` to `#100` regardless of network response latency.
- **Dynamic Type Badges**: Colored badges matching official Pokémon type color schemes.
- **Real-Time Search**: Filter Pokémon instantly by name without extra network requests.
- **High-Quality Artwork**: Official artwork loaded on demand.
- **Centralized Styling**: Single, maintainable CSS file (`App.css`).

## Tech Stack

- **Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **API**: [PokéAPI](https://pokeapi.co/)
- **Styling**: Vanilla CSS3

## Project Structure

```text
src/
├── api/
│   └── pokeapi.js         # API fetch functions for PokéAPI
├── components/
│   ├── PokemonCard.jsx    # Individual Pokémon card component
│   └── PokemonList.jsx    # Responsive grid layout component
├── App.css                # Centralized global & component stylesheet
├── App.jsx                # Main entry component (state & search logic)
└── main.jsx               # Application root
```

## Getting started

### Prerequisites

Make sure you have `Node.js` intalled on your machine.

**Installation**

1. Clone or navigate to the repository:

```bash
cd your-pokedex-folder
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and go to `http://localhost:5173/` to vieu the app.

## Available Scripts

- `npm run dev` Start the vite development server with Hot Module Replacement (HMR).
- `npm run build` Builds the application for production in the `dist` folder.
- `npm run preview` Locally previews the production build.
