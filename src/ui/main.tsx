import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { appDependenciesContainer } from "@/config/appDependenciesContainer";

import { App } from "./app/App";

const root = document.getElementById("root");

if (root) {
  createRoot(root).render(
    <StrictMode>
      <App appDependenciesContainer={appDependenciesContainer} />
    </StrictMode>
  );
}
