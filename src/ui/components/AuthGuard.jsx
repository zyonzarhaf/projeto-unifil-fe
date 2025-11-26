import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";
import PageLoader from "./PageLoader";

const AuthGuard = () => {
  const { user, userLoading } = useAuth();

  if (userLoading) {
    return <PageLoader message="Autenticando..." />
  }

  if (!userLoading && !user) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default AuthGuard;
