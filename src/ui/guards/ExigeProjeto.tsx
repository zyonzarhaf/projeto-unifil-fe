import { Navigate, Outlet } from "react-router";

import { PageLoader } from "@/ui/components/PageLoader";
import { useAuth } from "@/ui/context/useAuth";

export const ExigeProjeto = () => {
  const { user, isPending } = useAuth();

  if (isPending) {
    return <PageLoader message="Carregando dados do projeto..." />;
  }

  if (!user?.projetoId) {
    return <Navigate to="/sessao/projeto" replace />;
  }

  return <Outlet />;
};
