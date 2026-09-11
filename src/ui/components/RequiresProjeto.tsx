import { Navigate, Outlet } from "react-router";

import { useAuth } from "@/ui/context";

import PageLoader from "./PageLoader";

const RequiresProjeto = () => {
  const { user, isPending } = useAuth();

  if (isPending) {
    return <PageLoader message="Carregando dados do projeto..." />;
  }

  if (!user?.projetoId) {
    return <Navigate to="/projetos" replace />;
  }

  return <Outlet />;
};

export default RequiresProjeto;
