# Pokedex

A clean, responsive, and lightweight Pokedex web application built with React and Vite. It displays the first 100 Pokemon fetched from the [PokeAPI](https://pokeapi.co/), ordered by official index, with high-resolution artwork, type badges, and real-time search.

## Features

- **100 Pokemon list**: Fetches and displays the first 100 Pokemon from PokeAPI
- **Strict index ordering**: Guaranteed order from `#001` to `#100` regardless of network latency
- **Dynamic type badges**: Colored badges matching official Pokemon type color schemes
- **Real-time search**: Filter Pokemon instantly by name with no extra network requests
- **High-quality artwork**: Official artwork loaded on demand
- **CSS-in-JS styles**: All styles live in JavaScript modules using `UPPER_SNAKE_CASE` constants

## Tech Stack

- **Framework**: [React](https://react.dev/)
- **Build tool**: [Vite](https://vitejs.dev/)
- **API**: [PokeAPI](https://pokeapi.co/)
- **Styling**: JavaScript style objects (CSS-in-JS)

## Project Structure

```text
src/
├── api/
│   └── pokeapi.js              # PokeAPI fetch helpers
├── components/
│   ├── PokemonCard.jsx         # Individual Pokemon card
│   ├── PokemonList.jsx         # Responsive grid of cards
│   └── SearchBar.jsx           # Search input
├── styles/
│   ├── colors.js               # Color palette and type colors
│   ├── global.js               # Body and root styles
│   ├── app.js                  # App layout styles
│   ├── pokemonCard.js          # Card and type badge styles
│   ├── pokemonList.js          # Grid layout styles
│   └── searchBar.js            # Search bar styles
├── App.jsx                     # Root component (state and data)
└── main.jsx                    # Application entry point
```

## Getting Started

### Prerequisites

Node.js installed on your machine.

### Installation

1. Clone the repository and enter the project folder:

```bash
git clone https://github.com/hari-soa/pokedex.git
cd pokedex
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser at `http://localhost:5173/`.

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Build the application for production into `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run oxlint on the project |

## Architecture Notes

- Styles are pure JavaScript objects exported as `UPPER_SNAKE_CASE` constants
- Type badge colors are resolved at runtime from a shared color map
- Hover and focus states are handled with React local state (no CSS pseudo-classes)
- Global body and root styles are applied once at application bootstrap in `main.jsx`
