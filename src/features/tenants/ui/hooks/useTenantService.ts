import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useService } from "@/ui/context";

type Options = {
  tenants?: { enabled: boolean };
};

const useTenantService = ({ tenants = { enabled: false } }: Options = {}) => {
  const tenantService = useService("tenantService");
  const queryClient = useQueryClient();

  const tenantsQuery = useQuery({
    queryKey: ["tenants"],
    queryFn: () => tenantService.findTenants(),
    enabled: tenants.enabled,
  });

  const switchTenantMutation = useMutation({
    mutationFn: (tenantId: number) => tenantService.switchTenant(tenantId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["me"] }),
    onError: (error: Error) => {
      notifications.show({ title: "Erro", message: error.message, color: "red" });
    },
  });

  return {
    tenants: {
      data: tenantsQuery.data,
      error: tenantsQuery.error,
      isError: tenantsQuery.isError,
      isPending: tenantsQuery.isPending,
      refetch: tenantsQuery.refetch,
    },
    switchTenantMutation,
  };
};

export default useTenantService;
