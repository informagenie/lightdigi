import { readFile } from "node:fs/promises";
import path from "node:path";
import { contactContent } from "@/src/data/contact";
import { top100Email } from "@/src/data/top100";
import {
  getVisitorIp,
  isFromAnotherSite,
  isTooFrequent,
  kinshasaDate,
  parseEmail,
  readFields,
  reply
} from "@/src/lib/form-request";
import { isMailerReady, isMessageRefused, sendMail } from "@/src/lib/mailer";
import { recordRequest } from "@/src/lib/top100-log";

/** Adresse volontairement impossible à deviner : elle n'est donnée que dans l'e-mail. */
const PDF_URL = "https://lightdigital-consult.cd/documents/f8a44c175bbe5a90ad41";
const COVER_URL = "https://lightdigital-consult.cd/top-100/og.jpg";
/** Copie allégée pour la pièce jointe : beaucoup de messageries refusent les gros fichiers. */
const ATTACHMENT = "light-digital-top-100-edition-2026.pdf";

function buildEmail(hasAttachment: boolean) {
  const { heading, greeting, introAttached, introLink, button, signature } = top100Email;
  const body = [greeting, hasAttachment ? introAttached : introLink, ...top100Email.body];

  const html = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body style="margin:0;background:#f7f1e8;color:#171310;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff">
<tr><td style="background:#090706"><a href="${PDF_URL}"><img src="${COVER_URL}" width="560" alt="Top 100, édition 2026" style="display:block;width:100%;height:auto;border:0"></a></td></tr>
<tr><td style="padding:32px 28px">
<h1 style="margin:0 0 16px;font-size:26px;line-height:1.2">${heading}</h1>
${body.map((line) => `<p style="margin:0 0 16px;font-size:16px;line-height:1.6">${line}</p>`).join("\n")}
<p style="margin:24px 0"><a href="${PDF_URL}" style="display:inline-block;padding:14px 24px;border-radius:99px;background:#f57a19;color:#090706;font-weight:bold;text-decoration:none">${button}</a></p>
<p style="margin:0;font-size:15px;line-height:1.6">${signature}<br><a href="https://lightdigital-consult.cd" style="color:#171310">lightdigital-consult.cd</a></p>
</td></tr></table></td></tr></table></body></html>`;

  return { html, text: [heading, ...body, `${button} : ${PDF_URL}`, signature].join("\n\n") };
}

async function readAttachment() {
  try {
    const file = await readFile(path.join(process.cwd(), "private", ATTACHMENT));
    return [{ filename: ATTACHMENT, content: file, contentType: "application/pdf" }];
  } catch (error) {
    console.error("[top-100] pièce jointe introuvable, envoi du lien seul", error);
    return undefined;
  }
}

async function sendDocument(to: string) {
  const message = {
    to,
    replyTo: contactContent.email,
    subject: top100Email.subject
  };
  const attachments = await readAttachment();

  try {
    await sendMail({ ...message, ...buildEmail(Boolean(attachments)), attachments });
  } catch (error) {
    // Pièce jointe refusée : l'e-mail part quand même, avec le lien.
    if (attachments && isMessageRefused(error)) {
      console.error("[top-100] pièce jointe refusée, envoi du lien seul", error);
      await sendMail({ ...message, ...buildEmail(false) });
      return;
    }
    throw error;
  }
}

/** Garde une trace de chaque demande dans la boîte de l'agence. */
function notifyAgency(visitor: string, news: boolean) {
  return sendMail({
    to: contactContent.email,
    replyTo: visitor,
    subject: `Demande du Top 100 : ${visitor}`,
    text: [
      `Adresse : ${visitor}`,
      `Souhaite recevoir les actualités : ${news ? "oui" : "non"}`,
      `Date : ${kinshasaDate()}`
    ].join("\n")
  });
}

export async function POST(request: Request) {
  if (isFromAnotherSite(request)) {
    return reply(403, "failed");
  }

  const fields = await readFields(request);
  if (!fields) {
    return reply(400, "invalid");
  }

  // Champ invisible pour les visiteurs : seul un robot le remplit.
  if (fields.website) {
    return reply(200, "ok");
  }

  const address = parseEmail(fields.email);
  if (!address) {
    return reply(400, "invalid");
  }

  if (isTooFrequent(`top100:mail:${address}`, 3) || isTooFrequent(`top100:ip:${getVisitorIp(request)}`, 20)) {
    return reply(429, "tooMany");
  }

  if (!isMailerReady()) {
    console.error("[top-100] SMTP_USER et SMTP_PASSWORD ne sont pas configurés");
    return reply(503, "failed");
  }

  const news = fields.news === true;
  const [sent, noted] = await Promise.allSettled([sendDocument(address), notifyAgency(address, news)]);

  await recordRequest(address, news, sent.status === "fulfilled").catch((error) =>
    console.error("[top-100] demande absente du suivi", error)
  );

  if (noted.status === "rejected") {
    console.error("[top-100] demande non transmise à l'agence", noted.reason);
  }
  if (sent.status === "rejected") {
    console.error("[top-100] e-mail non envoyé", sent.reason);
    return reply(502, "failed");
  }

  return reply(200, "ok");
}
