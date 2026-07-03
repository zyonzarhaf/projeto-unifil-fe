import type { ReactNode } from "react";

import usePermissions from "@/ui/hooks/usePermissions";

type Permissions = string | string[];
type Mode = "and" | "or";

type CanProps = {
  permissions: Permissions;
  mode?: Mode;
  children: ReactNode;
};

const Can = ({
  permissions,
  mode,
  children,
}: CanProps) => {
  const { can } = usePermissions();
  const allow = can(permissions, mode);

  if (!allow) return null;

  return <>{children}</>;
};

export default Can;
