import { Navigate, Outlet } from "react-router";

import { PageLoader } from "@/ui/components/PageLoader";
import { useAuth } from "@/ui/context/useAuth";

export const ExigeAutenticacao = () => {
  const { user, isPending } = useAuth();

  if (isPending) {
    return <PageLoader message="Autenticando..." />;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
