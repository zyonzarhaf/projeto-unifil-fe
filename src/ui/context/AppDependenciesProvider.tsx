import type { ReactNode } from "react";

import type { AppDependenciesContainer } from "@/config/appDependenciesContainer";

import { AppDependenciesContext } from "./AppDependenciesContext";

type Props = {
  appDependenciesContainer: AppDependenciesContainer;
  children: ReactNode;
};

export const AppDependenciesProvider = ({
  appDependenciesContainer,
  children,
}: Props) => (
  <AppDependenciesContext.Provider value={appDependenciesContainer}>
    {children}
  </AppDependenciesContext.Provider>
);
