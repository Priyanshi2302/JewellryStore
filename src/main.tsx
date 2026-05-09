import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
// @ts-ignore: Cannot find module or type declarations for side-effect import of './styles/index.css'.
import "./styles/index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element was not found.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
