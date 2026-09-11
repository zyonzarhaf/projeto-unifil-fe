import { decodeJwt } from "jose";
import Cookies from "js-cookie";

import type { JwtClaims } from "./JwtClaims";

export const readTokenPayload = (): JwtClaims | null => {
  const raw = Cookies.get("token_payload");

  if (!raw) return null;

  try {
    const payload = decodeJwt(raw + ".") as unknown as JwtClaims;

    if (!payload.sub || !payload.permissions) return null;

    return payload;
  } catch {
    return null;
  }
};
