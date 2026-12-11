"use client";

export default function SearchBar({ value, onChange, total, filtered }) {
  return (
    <div className="w-full max-w-xl mx-auto">
      <div className="relative group">
        <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-red-600 via-orange-500 to-amber-400 opacity-40 blur group-focus-within:opacity-70 transition duration-300" />
        <div className="relative flex items-center gap-3 rounded-2xl bg-pokedex-card border border-pokedex-border px-4 py-3 shadow-xl">
          <svg
            className="h-5 w-5 shrink-0 text-pokedex-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
            />
          </svg>
          <input
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search Pokemon by name or number..."
            className="w-full bg-transparent text-white placeholder:text-pokedex-muted outline-none text-base"
            autoComplete="off"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="text-pokedex-muted hover:text-white text-sm transition"
            >
              Clear
            </button>
          )}
        </div>
      </div>
      <p className="mt-3 text-center text-sm text-pokedex-muted">
        Showing{" "}
        <span className="text-white font-medium">{filtered}</span> of{" "}
        <span className="text-white font-medium">{total}</span> Pokemon
      </p>
    </div>
  );
}
