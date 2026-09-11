import { useCallback, useEffect, useMemo, useState } from "react";

import type { Me } from "@/features/auth/domain-model";
import { MeMapper, readTokenPayload } from "@/features/auth/infrastructure";

import { AuthContext } from "./AuthContext";

type Props = { children: React.ReactNode };

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<Me | null>(null);
  const [isPending, setIsPending] = useState(true);

  const refreshAuth = useCallback(() => {
    const claims = readTokenPayload();
    setUser(claims ? MeMapper.toMe(claims) : null);
  }, []);

  useEffect(() => {
    refreshAuth();
    setIsPending(false);
  }, [refreshAuth]);

  const value = useMemo(
    () => ({ user, isPending, refreshAuth }),
    [user, isPending, refreshAuth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
