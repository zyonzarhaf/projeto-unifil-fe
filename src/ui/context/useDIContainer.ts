import { use, useContext } from "react";

import { DIContainerContext, createDIContainer } from "./DIContainerContext";

type DIContainer = ReturnType<typeof createDIContainer>;
type DependencyKey = keyof DIContainer;
type AsyncDependency<K extends DependencyKey> = Awaited<ReturnType<DIContainer[K]>>;

const cache = new Map<DependencyKey, Promise<unknown>>();

export const useDIContainer = <K extends DependencyKey>(
  key: K
): AsyncDependency<K> => {
  const context = useContext(DIContainerContext);

  if (!context)
    throw new Error("useDIContainer must be used within DIContainerProvider");

  if (!cache.has(key)) cache.set(key, context[key]());

  return use(cache.get(key)!) as AsyncDependency<K>;
};
