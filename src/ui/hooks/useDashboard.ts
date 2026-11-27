import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/config/reactQuery";
import { useAppDependenciesContainer } from "@/ui/context/useAppDependenciesContainer";

export const useDashboard = () => {
  const dashboardRepository = useAppDependenciesContainer().resolve(
    "dashboardRepository"
  );

  const dashboardQuery = useQuery({
    queryKey: queryKeys.dashboard(),
    queryFn: () => dashboardRepository.getDashboard(),
  });

  return {
    dashboard: {
      data: dashboardQuery.data,
      error: dashboardQuery.error,
      isError: dashboardQuery.isError,
      isPending: dashboardQuery.isPending,
      refetch: dashboardQuery.refetch,
    },
  };
};
