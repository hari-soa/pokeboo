import {
  PRIMARY_COLOR,
  ID_COLOR,
  NAME_COLOR,
  CARD_SHADOW,
  CARD_SHADOW_HOVER,
  TYPE_COLORS,
  TYPE_TEXT_DARK,
  SECONDARY_COLOR,
} from "./colors";

export const POKEMON_CARD = {
  backgroundColor: PRIMARY_COLOR,
  borderRadius: "12px",
  padding: "35px",
  textAlign: "center",
  boxShadow: CARD_SHADOW,
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
  cursor: "pointer",
};

export const POKEMON_CARD_HOVER = {
  transform: "translateY(-5px)",
  boxShadow: CARD_SHADOW_HOVER,
};

export const POKEMON_ID = {
  color: ID_COLOR,
  fontSize: "0.85rem",
  fontWeight: "bold",
  display: "block",
};

export const POKEMON_IMAGE = {
  width: "120px",
  height: "120px",
  objectFit: "contain",
  margin: "10px 0",
};

export const POKEMON_NAME = {
  textTransform: "capitalize",
  margin: "8px 0",
  color: NAME_COLOR,
  fontSize: "1.1rem",
};

export const TYPES_CONTAINER = {
  display: "flex",
  justifyContent: "center",
  gap: "6px",
};

export const TYPE_BADGE_BASE = {
  padding: "4px 10px",
  borderRadius: "6px",
  fontSize: "0.75rem",
  fontWeight: "bold",
  textTransform: "capitalize",
};

export const getTypeBadgeStyle = (type) => {
  const backgroundColor = TYPE_COLORS[type] || SECONDARY_COLOR;
  const color = TYPE_TEXT_DARK.has(type) ? SECONDARY_COLOR : PRIMARY_COLOR;
  return {
    ...TYPE_BADGE_BASE,
    backgroundColor,
    color,
  };
};
