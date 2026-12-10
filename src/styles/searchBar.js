import { PRIMARY_COLOR, FOCUS_BORDER_COLOR } from "./colors";

export const SEARCH_CONTAINER = {
  display: "flex",
  justifyContent: "center",
  margin: "20px 0",
};

export const SEARCH_INPUT = {
  width: "100%",
  maxWidth: "400px",
  padding: "12px 16px",
  fontSize: "1rem",
  border: `2px solid ${PRIMARY_COLOR}`,
  borderRadius: "8px",
  outline: "none",
  transition: "border-color 0.2s ease",
  boxSizing: "border-box",
};

export const SEARCH_INPUT_FOCUS = {
  borderColor: FOCUS_BORDER_COLOR,
};
