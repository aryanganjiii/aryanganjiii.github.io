import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./tokens.css";
import "./styles.css";
import "./device-showcase.css";
import "./creative-theme.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root application element");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
