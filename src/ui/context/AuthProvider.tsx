import type { ReactNode } from "react";

import { useAuthenticationService } from "@/features/usuarios/ui/hooks";

import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { me } = useAuthenticationService({
    me: { enabled: true },
  });

  return <AuthContext.Provider value={me}>{children}</AuthContext.Provider>;
};
