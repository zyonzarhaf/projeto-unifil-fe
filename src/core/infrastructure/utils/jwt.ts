import { decodeJwt } from "jose";
import Cookies from "js-cookie";
import { inflateRaw } from "pako";

export const claim = (claims: unknown, key: string): unknown =>
  typeof claims === "object" && claims !== null
    ? (claims as Record<string, unknown>)[key]
    : undefined;

export const decompressClaim = (claim: string): unknown => {
  const base64 = claim.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    "="
  );
  const binary = Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
  const decompressed = inflateRaw(binary);
  const json = new TextDecoder().decode(decompressed);

  return JSON.parse(json);
};

const tryDecompressClaim = (value: unknown): unknown => {
  if (typeof value !== "string") return value;

  try {
    return decompressClaim(value);
  } catch {
    return value;
  }
};

export const readJwtPayload = ({ decompress = false } = {}): unknown => {
  const raw = Cookies.get("token_payload");

  if (!raw) return null;

  try {
    const payload = decodeJwt(raw + ".");

    if (!decompress) return payload;

    return Object.fromEntries(
      Object.entries(payload).map(([key, value]) => [
        key,
        tryDecompressClaim(value),
      ])
    );
  } catch {
    return null;
  }
};
