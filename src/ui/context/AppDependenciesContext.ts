import { createContext } from "react";

import type { AppDependenciesContainer } from "@/config/appDependenciesContainer";

export const AppDependenciesContext =
  createContext<AppDependenciesContainer | null>(null);
