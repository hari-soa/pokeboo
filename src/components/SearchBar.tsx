import {
  SEARCH_ROOT,
  SEARCH_GROUP,
  SEARCH_GLOW,
  SEARCH_BOX,
  SEARCH_ICON,
  SEARCH_INPUT,
  SEARCH_CLEAR,
  REGION_SELECT,
} from "@/styles/searchBar";
import { REGIONS } from "@/lib/regions";

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (searchTerm: string) => void;
  selectedRegion: string;
  onRegionChange: (region: string) => void;
}

export default function SearchBar({
  searchTerm,
  onSearchChange,
  selectedRegion,
  onRegionChange,
}: SearchBarProps) {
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
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by name or number..."
            className={SEARCH_INPUT}
            autoComplete="off"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className={SEARCH_CLEAR}
            >
              Clear
            </button>
          )}
          <label className="sr-only" htmlFor="pokedex-region">
            Filter by region
          </label>
          <select
            id="pokedex-region"
            className={REGION_SELECT}
            value={selectedRegion}
            onChange={(event) => onRegionChange(event.target.value)}
          >
            <option value="all">All regions</option>
            {REGIONS.map((region) => (
              <option key={region.id} value={region.id}>
                {region.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
