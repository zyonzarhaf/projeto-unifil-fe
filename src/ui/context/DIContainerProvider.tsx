import type { ReactNode } from "react";

import { DIContainerContext, createDIContainer } from "./DIContainerContext";

type Props = { children: ReactNode };

export const DIContainerProvider = ({ children }: Props) => (
  <DIContainerContext.Provider value={createDIContainer()}>
    {children}
  </DIContainerContext.Provider>
);
