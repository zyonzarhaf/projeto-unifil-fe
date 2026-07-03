import { Navigate, Outlet } from "react-router";

import { useAuth } from "@/ui/context";

import PageLoader from "./PageLoader";

const RequiresOrganizacao = () => {
  const auth = useAuth();

  if (auth.isPending) {
    return <PageLoader message="Carregando dados da sua organização..." />;
  }

  if (!auth.data?.items[0]?.organizacaoId) {
    return <Navigate to="/organizacoes" replace />;
  }

  return <Outlet />;
};

export default RequiresOrganizacao;
