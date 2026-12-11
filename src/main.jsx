import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BODY_STYLE, ROOT_STYLE } from "./styles/global";

Object.assign(document.body.style, BODY_STYLE);

const rootElement = document.getElementById("root");
Object.assign(rootElement.style, ROOT_STYLE);

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
