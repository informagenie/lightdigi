/**
 * Vérifications communes aux formulaires du site (Top 100 et contact).
 * À utiliser côté serveur uniquement.
 */

const EMAIL_PATTERN = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;.]{2,}$/;

export const reply = (status: number, result: "ok" | "invalid" | "tooMany" | "failed") =>
  Response.json({ result }, { status, headers: { "cache-control": "no-store" } });

/** Un autre site ne doit pas pouvoir utiliser nos formulaires. */
export function isFromAnotherSite(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  return Boolean(site && site !== "same-origin");
}

export async function readFields(request: Request) {
  const data: unknown = await request.json().catch(() => null);
  return data && typeof data === "object" ? (data as Record<string, unknown>) : null;
}

/** Une seule adresse, bien formée, ou null. */
export function parseEmail(value: unknown) {
  const address = typeof value === "string" ? value.trim().toLowerCase() : "";
  return address.length <= 254 && EMAIL_PATTERN.test(address) ? address : null;
}

export const getVisitorIp = (request: Request) =>
  request.headers.get("cf-connecting-ip") ?? request.headers.get("x-nf-client-connection-ip") ?? "inconnue";

/** Freine les envois en rafale. La mémoire est propre à chaque instance du serveur. */
const WINDOW_MS = 10 * 60 * 1000;
const recent = new Map<string, number[]>();

export function isTooFrequent(key: string, max: number) {
  const now = Date.now();
  const calls = (recent.get(key) ?? []).filter((time) => now - time < WINDOW_MS);

  if (calls.length >= max) {
    return true;
  }
  if (recent.size > 5000) {
    recent.clear();
  }
  recent.set(key, [...calls, now]);
  return false;
}

export function kinshasaDate() {
  const date = new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Africa/Kinshasa"
  }).format(new Date());

  return `${date} (heure de Kinshasa)`;
}
