import { Navigate, Outlet } from "react-router";

import { usePermissions } from "@/ui/hooks/usePermissions";

// Backoffice não seleciona organização nem projeto
export const RecusaBackoffice = () => {
  const { can } = usePermissions();

  if (can("backoffice.acessar")) {
    return <Navigate to="/usuarios" replace />;
  }

  return <Outlet />;
};
