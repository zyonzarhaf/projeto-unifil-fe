import { Navigate, Outlet } from "react-router";

import { PageLoader } from "@/ui/components/PageLoader";
import { useAuth } from "@/ui/context/useAuth";

export const ExigeOrganizacao = () => {
  const { user, isPending } = useAuth();

  if (isPending) {
    return <PageLoader message="Carregando dados da sua organização..." />;
  }

  if (!user?.organizacaoId) {
    return <Navigate to="/sessao/organizacao" replace />;
  }

  return <Outlet />;
};
