import { Navigate, Outlet } from "react-router";

import { useAuth } from "@/ui/context";

import PageLoader from "./PageLoader";

const AuthGuard = () => {
  const { user, isPending } = useAuth();

  if (isPending) return <PageLoader message="Autenticando..." />;

  if (!user?.usuarioId) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default AuthGuard;
