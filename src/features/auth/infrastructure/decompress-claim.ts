import { inflateRaw } from "pako";

export const decompressClaim = (
  claim: string | string[] | undefined | null
): string[] => {
  if (!claim) return [];
  if (Array.isArray(claim)) return claim;

  const base64 = claim.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    "="
  );
  const binary = Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
  const decompressed = inflateRaw(binary);
  const json = new TextDecoder().decode(decompressed);

  return JSON.parse(json) as string[];
};
