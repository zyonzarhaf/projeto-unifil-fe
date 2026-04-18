import { use, useContext } from "react";

import { DIContainerContext } from "./DIContainerContext";
import type { ServiceKey, ServiceReturn } from "./DIContainerProvider";

const cache = new Map<ServiceKey, Promise<unknown>>();

export const useDIContainer = <K extends ServiceKey>(
  key: K
): ServiceReturn<K> => {
  const context = useContext(DIContainerContext);

  if (!context) throw new Error(
    "useDIContainer must be used within DIContainerProvider"
  );

  if (!cache.has(key)) cache.set(key, context[key]());

  return use(cache.get(key)!) as ServiceReturn<K>;
};
