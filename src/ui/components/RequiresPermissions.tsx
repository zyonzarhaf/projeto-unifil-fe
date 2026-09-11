import { Outlet } from "react-router";

import { useAuth } from "@/ui/context";
import usePermissions from "@/ui/hooks/usePermissions";
import NaoAutorizado from "@/ui/pages/NaoAutorizado";

import PageLoader from "./PageLoader";

type Permissions = string | string[];
type Mode = "and" | "or";

type RequiresPermissionsProps = {
  permissions: Permissions;
  mode?: Mode;
};

const RequiresPermissions = ({
  permissions,
  mode,
}: RequiresPermissionsProps) => {
  const { user, isPending } = useAuth();
  const { can } = usePermissions();

  if (isPending || !user) return <PageLoader />;

  if (!can(permissions, mode)) return <NaoAutorizado />;

  return <Outlet />;
};

export default RequiresPermissions;
