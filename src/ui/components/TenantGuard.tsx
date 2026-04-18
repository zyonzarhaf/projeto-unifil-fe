import { Navigate, Outlet } from "react-router";

import { useAuth } from "@/ui/context";

import PageLoader from "./PageLoader";

const TenantGuard = () => {
  const auth = useAuth();

  if (auth.isPending) return <PageLoader message="Verificando tenant..." />;

  if (!auth.data?.items[0]?.tenant) return <Navigate to="/tenants" replace />;

  return <Outlet />;
};

export default TenantGuard;
