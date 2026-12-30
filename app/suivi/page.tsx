import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import { Button } from "@/src/components/ui/Button/Button";
import { Container } from "@/src/components/ui/Container/Container";
import { DayChart } from "@/src/components/ui/DayChart/DayChart";
import { suiviContent as content } from "@/src/data/suivi";
import { hasSession, isAccessConfigured } from "@/src/lib/private-access";
import { getTop100Report } from "@/src/lib/top100-log";
import styles from "./suivi.module.scss";

export const metadata: Metadata = {
  title: content.metaTitle,
  robots: { index: false, follow: false }
};

type SuiviPageProps = { searchParams: Promise<{ erreur?: string | string[] }> };
type LoginError = keyof typeof content.login.errors;

export default async function SuiviPage({ searchParams }: SuiviPageProps) {
  if (await hasSession()) {
    return (
      <main className={styles.page}>
        <Container>
          <div className={styles.top}>
            <h1>{content.title}</h1>
            <form action="/suivi/deconnexion" method="post">
              <button type="submit" className={styles.link}>
                {content.logout}
              </button>
            </form>
          </div>
          <Report />
        </Container>
      </main>
    );
  }

  const { erreur } = await searchParams;
  const error = isAccessConfigured() ? erreur : "configuration";

  return (
    <main className={styles.page}>
      <Container>
        <form className={styles.login} action="/suivi/connexion" method="post">
          <Image src="/brand/light-digital-logo.png" alt="Light Digital" width={75} height={56} />
          <h1>{content.title}</h1>
          <p>{content.login.lead}</p>
          <label htmlFor="password">{content.login.label}</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required />
          {typeof error === "string" && error in content.login.errors ? (
            <p className={styles.error} role="alert">
              {content.login.errors[error as LoginError]}
            </p>
          ) : null}
          <Button type="submit">{content.login.submit}</Button>
        </form>
      </Container>
    </main>
  );
}

async function Report() {
  const report = await getTop100Report().catch((error) => {
    console.error("[suivi] registre illisible", error);
    return null;
  });

  if (!report) {
    return <p className={styles.note}>{content.unavailable}</p>;
  }

  const { figures, list } = content;
  const { people, days, delivered, readings } = report;
  const formatDate = new Intl.DateTimeFormat("fr-FR", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Kinshasa"
  });

  return (
    <>
      <dl className={styles.figures}>
        {[
          [figures.requests, delivered],
          [figures.people, people.length],
          [figures.news, people.filter((person) => person.news).length],
          [figures.readings, readings]
        ].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value.toLocaleString("fr-FR")}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.note}>{content.readingsNote}</p>

      <section className={styles.block}>
        <DayChart title={content.chart.title} days={days} labels={content.chart} />
      </section>

      <section className={styles.block} aria-labelledby="adresses">
        <div className={styles.top}>
          <h2 id="adresses">{list.title}</h2>
          {people.length > 0 ? (
            <a className={styles.export} href="/suivi/export" download>
              <Download aria-hidden="true" size={18} strokeWidth={2.25} />
              {list.export}
            </a>
          ) : null}
        </div>

        {people.length > 0 ? (
          <>
            <p className={styles.note}>{list.consent}</p>
            <div className={styles.scroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">{list.email}</th>
                    <th scope="col">{list.news}</th>
                    <th scope="col">{list.last}</th>
                    <th scope="col">{list.count}</th>
                  </tr>
                </thead>
                <tbody>
                  {people.map((person) => (
                    <tr key={person.email}>
                      <td>
                        <a href={`mailto:${person.email}`}>{person.email}</a>
                        {person.delivered ? null : <span className={styles.failed}>{list.failed}</span>}
                      </td>
                      <td data-label={list.news}>{person.news ? list.yes : list.no}</td>
                      <td data-label={list.last}>{formatDate.format(person.last)}</td>
                      <td data-label={list.count}>{person.requests}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p className={styles.note}>{list.empty}</p>
        )}
      </section>
    </>
  );
}
