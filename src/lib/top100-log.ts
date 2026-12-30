import { randomUUID } from "node:crypto";
import { getStore } from "@netlify/blobs";

/**
 * Registre des demandes du Top 100, dans le stockage du site chez Netlify.
 * À utiliser côté serveur uniquement.
 *
 * Une entrée par événement, et tout tient dans son nom : deux demandes simultanées
 * ne s'écrasent jamais, et une seule lecture de la liste suffit pour les chiffres.
 */
const REQUESTS = "demandes/";
const READINGS = "lectures/";
const DAY_MS = 24 * 60 * 60 * 1000;
const CHART_DAYS = 30;

const openStore = () => getStore("top-100");
const flag = (value: boolean) => (value ? "1" : "0");

export async function recordRequest(email: string, news: boolean, delivered: boolean) {
  const address = Buffer.from(email).toString("base64url");
  await openStore().set(`${REQUESTS}${Date.now()}.${flag(delivered)}.${flag(news)}.${address}`, "");
}

export async function recordReading() {
  await openStore().set(`${READINGS}${Date.now()}.${randomUUID()}`, "");
}

export type Top100Person = {
  email: string;
  first: number;
  last: number;
  requests: number;
  news: boolean;
  delivered: boolean;
};

function parseRequest(key: string) {
  const [time, delivered, news, address] = key.slice(REQUESTS.length).split(".");
  const email = Buffer.from(address ?? "", "base64url").toString();
  return email && Number(time)
    ? [{ time: Number(time), delivered: delivered === "1", news: news === "1", email }]
    : [];
}

/** Jour du calendrier à Kinshasa, sous la forme 2026-12-31. */
const dayKey = (time: number) => new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Kinshasa" }).format(time);

export async function getTop100Report() {
  const store = openStore();
  const [requestList, readingList] = await Promise.all([
    store.list({ prefix: REQUESTS }),
    store.list({ prefix: READINGS })
  ]);
  const requests = requestList.blobs.flatMap(({ key }) => parseRequest(key));
  const delivered = requests.filter((request) => request.delivered);

  const people = new Map<string, Top100Person>();
  for (const { email, time, news, delivered: sent } of requests) {
    const known = people.get(email);
    people.set(email, {
      email,
      first: Math.min(time, known?.first ?? time),
      last: Math.max(time, known?.last ?? time),
      requests: (known?.requests ?? 0) + 1,
      news: news || Boolean(known?.news),
      delivered: sent || Boolean(known?.delivered)
    });
  }

  const perDay = new Map<string, number>();
  for (const { time } of delivered) {
    perDay.set(dayKey(time), (perDay.get(dayKey(time)) ?? 0) + 1);
  }
  const now = Date.now();
  const days = Array.from({ length: CHART_DAYS }, (_, index) => {
    const time = now - (CHART_DAYS - 1 - index) * DAY_MS;
    return { time, count: perDay.get(dayKey(time)) ?? 0 };
  });

  return {
    delivered: delivered.length,
    readings: readingList.blobs.length,
    people: [...people.values()].sort((a, b) => b.last - a.last),
    days
  };
}
