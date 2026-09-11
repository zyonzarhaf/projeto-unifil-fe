import { createContext } from "react";

import type { Me } from "@/features/auth/domain-model";

type AuthContextValue = {
  user: Me | null;
  isPending: boolean;
  refreshAuth: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
