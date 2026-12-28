import "@fontsource-variable/big-shoulders";
import "@fontsource-variable/grenze-gotisch";
import "@fontsource-variable/archivo";
import "./estilo.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
