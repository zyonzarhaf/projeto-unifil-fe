import { Navigate, Outlet } from "react-router";

import { useAuth } from "@/ui/context";

import PageLoader from "./PageLoader";

const RequiresAuthentication = () => {
  const auth = useAuth();

  if (auth.isPending) {
    return <PageLoader message="Autenticando..." />;
  }

  if (!auth.data?.items[0]?.usuarioId) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default RequiresAuthentication;
