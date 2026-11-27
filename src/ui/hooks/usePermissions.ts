import { useCallback, useMemo } from "react";

import { useAuth } from "@/ui/context/useAuth";

type Permissions = string | string[];
type Mode = "and" | "or";

const hasPermission = (
  existingPermissions: string[],
  requiredPermission: string
) => {
  if (existingPermissions.includes(requiredPermission)) return true;

  const resource = requiredPermission.split(".")[0];

  return existingPermissions.includes(`${resource}.*`);
};

export const usePermissions = () => {
  const { user } = useAuth();

  const existingPermissions = useMemo(
    () => user?.permissoes ?? [],
    [user?.permissoes]
  );

  const can = useCallback(
    (permissions: Permissions, mode: Mode = "and"): boolean => {
      const list = Array.isArray(permissions) ? permissions : [permissions];

      if (list.length === 0) return true;

      return mode === "and"
        ? list.every((p) => hasPermission(existingPermissions, p))
        : list.some((p) => hasPermission(existingPermissions, p));
    },
    [existingPermissions]
  );

  return { can };
};
