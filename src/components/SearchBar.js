import {
  SEARCH_ROOT,
  SEARCH_GROUP,
  SEARCH_GLOW,
  SEARCH_BOX,
  SEARCH_ICON,
  SEARCH_INPUT,
  SEARCH_CLEAR,
  SEARCH_META,
  SEARCH_COUNT,
} from "@/styles/searchBar";

export default function SearchBar({ value, onChange, total, filtered }) {
  return (
    <div className={SEARCH_ROOT}>
      <div className={SEARCH_GROUP}>
        <div className={SEARCH_GLOW} />
        <div className={SEARCH_BOX}>
          <svg
            className={SEARCH_ICON}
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
            className={SEARCH_INPUT}
            autoComplete="off"
          />
          {value && (
            <button type="button" onClick={() => onChange("")} className={SEARCH_CLEAR}>
              Clear
            </button>
          )}
        </div>
      </div>
      <p className={SEARCH_META}>
        Showing <span className={SEARCH_COUNT}>{filtered}</span> of{" "}
        <span className={SEARCH_COUNT}>{total}</span> Pokemon
      </p>
    </div>
  );
}
