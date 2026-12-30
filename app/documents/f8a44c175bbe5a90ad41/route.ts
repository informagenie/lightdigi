import { recordReading } from "@/src/lib/top100-log";

/** Bouton « Lire en ligne » de l'e-mail : compte l'ouverture, puis affiche le PDF. */
// Augmenter v à chaque nouveau PDF : sans cela, l'ancien peut rester affiché plusieurs heures.
const PDF_PATH = "/documents/f8a44c175bbe5a90ad41/light-digital-top-100-edition-2026.pdf?v=2";

export async function GET(request: Request) {
  // Les antivirus de messagerie visitent aussi les liens : seule une vraie ouverture de page est comptée.
  if (request.headers.get("sec-fetch-mode") === "navigate") {
    await recordReading().catch((error) => console.error("[top-100] ouverture non comptée", error));
  }
  return new Response(null, { status: 307, headers: { location: PDF_PATH, "cache-control": "no-store" } });
}
