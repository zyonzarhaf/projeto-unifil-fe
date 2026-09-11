import { Navigate, Outlet } from "react-router";

import { useAuth } from "@/ui/context";

import PageLoader from "./PageLoader";

const RequiresOrganizacao = () => {
  const { user, isPending } = useAuth();

  if (isPending) {
    return <PageLoader message="Carregando dados da sua organização..." />;
  }

  if (!user?.organizacaoId) {
    return <Navigate to="/organizacoes" replace />;
  }

  return <Outlet />;
};

export default RequiresOrganizacao;
