import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * Accès à l'espace privé par un mot de passe unique (SUIVI_PASSWORD).
 * Changer ce mot de passe ferme aussitôt toutes les sessions ouvertes.
 */
const COOKIE = "suivi";
const SESSION_SECONDS = 12 * 60 * 60;
const MIN_LENGTH = 12;

const digest = (value: string) => createHash("sha256").update(value).digest();
const isSame = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

function getPassword() {
  const password = process.env.SUIVI_PASSWORD ?? "";
  return password.length >= MIN_LENGTH ? password : null;
}

const sign = (expires: string, password: string) =>
  createHmac("sha256", digest(`suivi:${password}`)).update(expires).digest("base64url");

export const isAccessConfigured = () => getPassword() !== null;

export function isPasswordValid(value: unknown) {
  const password = getPassword();
  return password !== null && typeof value === "string" && isSame(value, password);
}

export async function openSession() {
  const password = getPassword();
  if (!password) {
    return;
  }
  const expires = String(Date.now() + SESSION_SECONDS * 1000);

  (await cookies()).set(COOKIE, `${expires}.${sign(expires, password)}`, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/suivi",
    maxAge: SESSION_SECONDS
  });
}

export async function closeSession() {
  (await cookies()).set(COOKIE, "", { httpOnly: true, secure: true, sameSite: "lax", path: "/suivi", maxAge: 0 });
}

export async function hasSession() {
  const password = getPassword();
  const [expires = "", signature = ""] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return password !== null && isSame(signature, sign(expires, password)) && Number(expires) > Date.now();
}
