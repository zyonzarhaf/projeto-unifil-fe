import { Navigate, Outlet } from "react-router";

import { useAuth } from "@/ui/context";

import PageLoader from "./PageLoader";

const TenantGuard = () => {
  const { user, isPending } = useAuth();

  if (isPending) return <PageLoader message="Verificando tenant..." />;

  if (!user?.organizacaoId) return <Navigate to="/organizacoes" replace />;

  return <Outlet />;
};

export default TenantGuard;
