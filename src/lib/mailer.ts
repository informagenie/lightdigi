import nodemailer, { type SendMailOptions } from "nodemailer";

/**
 * Envoi d'e-mails par le serveur de l'agence (o2switch), en connexion chiffrée.
 * À utiliser côté serveur uniquement : les identifiants viennent des variables d'environnement.
 *
 * L'hôte est celui du serveur o2switch et non mail.lightdigital-consult.cd,
 * dont le certificat a expiré : la connexion serait refusée.
 */
const HOST = process.env.SMTP_HOST || "socle.o2switch.net";
const PORT = Number(process.env.SMTP_PORT) || 465;

export const isMailerReady = () => Boolean(process.env.SMTP_USER && process.env.SMTP_PASSWORD);

export function sendMail(options: Omit<SendMailOptions, "from">) {
  const user = process.env.SMTP_USER ?? "";
  const transport = nodemailer.createTransport({
    host: HOST,
    port: PORT,
    secure: true,
    auth: { user, pass: process.env.SMTP_PASSWORD },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 20_000
  });

  return transport.sendMail({ ...options, from: { name: "Light Digital Consulting", address: user } });
}

/** Le serveur a refusé le message lui-même (taille, contenu), pas la connexion. */
export function isMessageRefused(error: unknown) {
  const { code, responseCode } = (error ?? {}) as { code?: string; responseCode?: number };
  return code === "EMESSAGE" || responseCode === 552 || responseCode === 554;
}
