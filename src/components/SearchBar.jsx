import { useState } from "react";
import {
  SEARCH_CONTAINER,
  SEARCH_INPUT,
  SEARCH_INPUT_FOCUS,
} from "../styles/searchBar";

function SearchBar({ value, onChange }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div style={SEARCH_CONTAINER}>
      <input
        type="text"
        placeholder="Search for a Pokemon by name..."
        style={{
          ...SEARCH_INPUT,
          ...(isFocused ? SEARCH_INPUT_FOCUS : {}),
        }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </div>
  );
}

export default SearchBar;
