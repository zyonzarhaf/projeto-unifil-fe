import { Navigate, Outlet } from "react-router";

import { useAuth } from "@/ui/context";

import PageLoader from "./PageLoader";

const RequiresProjeto = () => {
  const auth = useAuth();

  if (auth.isPending) {
    return <PageLoader message="Carregando dados do projeto..." />;
  }

  if (!auth.data?.items[0]?.projetoId) {
    return <Navigate to="/projetos" replace />;
  }

  return <Outlet />;
};

export default RequiresProjeto;
