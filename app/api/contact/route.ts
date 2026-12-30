import { contactContent } from "@/src/data/contact";
import {
  getVisitorIp,
  isFromAnotherSite,
  isTooFrequent,
  kinshasaDate,
  parseEmail,
  readFields,
  reply
} from "@/src/lib/form-request";
import { isMailerReady, sendMail } from "@/src/lib/mailer";

const LIMITS = { name: 120, phone: 40, message: 5000 };

const asText = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const asLine = (value: unknown) => asText(value).replace(/\s+/g, " ");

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

  const name = asLine(fields.name);
  const email = parseEmail(fields.email);
  const phone = asLine(fields.phone);
  const message = asText(fields.message);

  if (
    !email ||
    !name ||
    !message ||
    name.length > LIMITS.name ||
    phone.length > LIMITS.phone ||
    message.length > LIMITS.message
  ) {
    return reply(400, "invalid");
  }

  if (isTooFrequent(`contact:mail:${email}`, 5) || isTooFrequent(`contact:ip:${getVisitorIp(request)}`, 20)) {
    return reply(429, "tooMany");
  }

  if (!isMailerReady()) {
    console.error("[contact] SMTP_USER et SMTP_PASSWORD ne sont pas configurés");
    return reply(503, "failed");
  }

  try {
    await sendMail({
      to: contactContent.email,
      replyTo: { name, address: email },
      subject: `Message du site : ${name}`,
      text: [
        `Nom : ${name}`,
        `E-mail : ${email}`,
        `Téléphone : ${phone || "non indiqué"}`,
        `Date : ${kinshasaDate()}`,
        "",
        message
      ].join("\n")
    });
  } catch (error) {
    console.error("[contact] message non envoyé", error);
    return reply(502, "failed");
  }

  return reply(200, "ok");
}
