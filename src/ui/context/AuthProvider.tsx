import { ReactNode } from "react";

import { useAuthentication } from "@/features/auth/ui/hooks";

import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { me } = useAuthentication({
    me: { enabled: true },
  });

  return <AuthContext.Provider value={me}>{children}</AuthContext.Provider>;
};
