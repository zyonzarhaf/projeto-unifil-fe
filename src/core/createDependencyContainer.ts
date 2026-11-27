type Registry = Record<string, unknown>;

export type DependencyContainer<TRegistry extends Registry = Registry> = {
  register: <TKey extends string, TValue>(
    key: TKey,
    value: TValue
  ) => DependencyContainer<TRegistry & Record<TKey, TValue>>;
  resolve: <TKey extends keyof TRegistry & string>(
    key: TKey
  ) => TRegistry[TKey];
};

export const createDependencyContainer = () => {
  const registry: Registry = {};

  const builder = <
    TRegistry extends Registry,
  >(): DependencyContainer<TRegistry> => ({
    register: <TKey extends string, TValue>(key: TKey, value: TValue) => {
      registry[key] = value;

      return builder<TRegistry & Record<TKey, TValue>>();
    },
    resolve: <TKey extends keyof TRegistry & string>(key: TKey) =>
      registry[key] as TRegistry[TKey],
  });

  return builder<Record<never, never>>();
};
