import { Outlet } from "react-router";

import { PageLoader } from "@/ui/components/PageLoader";
import { useAuth } from "@/ui/context/useAuth";
import { usePermissions } from "@/ui/hooks/usePermissions";
import { NaoAutorizado } from "@/ui/pages/NaoAutorizado";

type Permissions = string | string[];
type Mode = "and" | "or";

type ExigePermissoesProps = {
  permissions: Permissions;
  mode?: Mode;
};

export const ExigePermissoes = ({
  permissions,
  mode,
}: ExigePermissoesProps) => {
  const { user, isPending } = useAuth();
  const { can } = usePermissions();

  if (isPending || !user) return <PageLoader />;

  if (!can(permissions, mode)) return <NaoAutorizado />;

  return <Outlet />;
};
