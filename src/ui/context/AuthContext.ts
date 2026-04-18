import { createContext } from "react";

import type { Me } from "@/features/usuarios/domain-model";
import type { CanonicalResponse } from "@/types";

type AuthContextValue = {
  data: CanonicalResponse<Me> | undefined;
  error: Error | null;
  isError: boolean;
  isPending: boolean;
  refetch: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
