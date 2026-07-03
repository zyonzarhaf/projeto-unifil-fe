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
  const auth = useAuth();
  const { can } = usePermissions();

  if (auth.isPending || !auth.data) return <PageLoader />;

  if (!can(permissions, mode)) return <NaoAutorizado />;

  return <Outlet />;
};

export default RequiresPermissions;
