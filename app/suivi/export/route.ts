import { suiviContent } from "@/src/data/suivi";
import { hasSession } from "@/src/lib/private-access";
import { getTop100Report } from "@/src/lib/top100-log";

const { yes, no } = suiviContent.list;

const formatDate = (time: number) =>
  new Intl.DateTimeFormat("fr-FR", { dateStyle: "short", timeStyle: "short", timeZone: "Africa/Kinshasa" })
    .format(time)
    .replace(",", "");

/** Une adresse qui commence par =, +, - ou @ serait lue comme une formule par Excel. */
const asCell = (value: string | number) => {
  const text = String(value).replace(/^(?=[=+\-@\t\r])/, "'");
  return `"${text.replaceAll('"', '""')}"`;
};

export async function GET() {
  if (!(await hasSession())) {
    return new Response(null, { status: 303, headers: { location: "/suivi" } });
  }

  const { people } = await getTop100Report();
  const rows = [
    ["Adresse e-mail", "Veut les actualités", "Première demande", "Dernière demande", "Nombre de demandes", "PDF envoyé"],
    ...people.map((person) => [
      person.email,
      person.news ? yes : no,
      formatDate(person.first),
      formatDate(person.last),
      person.requests,
      person.delivered ? yes : no
    ])
  ];
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Kinshasa" }).format(new Date());

  // Le premier caractère (BOM) et le point-virgule font ouvrir le fichier correctement dans Excel en français.
  return new Response(`\uFEFF${rows.map((row) => row.map(asCell).join(";")).join("\r\n")}\r\n`, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="top-100-adresses-${day}.csv"`,
      "cache-control": "private, no-store"
    }
  });
}
