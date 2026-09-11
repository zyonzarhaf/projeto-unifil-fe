import {
  QueryClient,
  QueryCache,
  MutationCache,
} from "@tanstack/react-query";

import type { CustomError } from "@/infrastructure/api-client";

const isUnauthorizedError = (error: Error) => {
  const customError = error as unknown as CustomError;
  return customError.status === 401;
};

const handleGlobalError = (error: Error) => {
  if (isUnauthorizedError(error)) {
    window.location.href = "/";
  }
};

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: handleGlobalError,
  }),
  mutationCache: new MutationCache({
    onError: handleGlobalError,
  }),
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 30,
    },
  },
});
