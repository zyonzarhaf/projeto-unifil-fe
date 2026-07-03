import { Navigate, Outlet } from "react-router";

import { useAuth } from "@/ui/context";

import PageLoader from "./PageLoader";

const TenantGuard = () => {
  const auth = useAuth();

  if (auth.isPending) return <PageLoader message="Verificando tenant..." />;

  if (!auth.data?.items[0]?.organizacaoId) return <Navigate to="/organizacoes" replace />;

  return <Outlet />;
};

export default TenantGuard;
