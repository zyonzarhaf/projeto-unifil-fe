import type { ReactNode } from "react";

import {
  DIContainerContext,
  createFactories,
  type Factories,
} from "./DIContainerContext";

export type ServiceKey = keyof Factories;
export type ServiceReturn<K extends ServiceKey> = Awaited<ReturnType<Factories[K]>>;

type Props = { children: ReactNode };

export const DIContainerProvider = ({ children }: Props) => (
  <DIContainerContext.Provider value={createFactories()}>
    {children}
  </DIContainerContext.Provider>
);
