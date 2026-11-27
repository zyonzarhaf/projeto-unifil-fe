import { useContext } from "react";

import { AppDependenciesContext } from "./AppDependenciesContext";

/*
 * Acesso ao contêiner de dependências. Só os hooks
 * use{Entidade} devem chamar este hook.
 */
export const useAppDependenciesContainer = () => {
  const appDependenciesContainer = useContext(AppDependenciesContext);

  if (!appDependenciesContainer)
    throw new Error(
      "useAppDependenciesContainer must be used within AppDependenciesProvider"
    );

  return appDependenciesContainer;
};
