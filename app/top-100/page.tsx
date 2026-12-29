import Image from "next/image";
import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Header } from "@/src/components/navigation/Header/Header";
import { Footer } from "@/src/components/sections/Footer/Footer";
import { Button } from "@/src/components/ui/Button/Button";
import { Container } from "@/src/components/ui/Container/Container";
import { Reveal } from "@/src/components/ui/Reveal/Reveal";
import { SectionHeading } from "@/src/components/ui/SectionHeading/SectionHeading";
import {
  top100Document,
  top100FinalContent,
  top100MethodContent,
  top100PageContent,
  top100PreviewContent,
  top100Sectors,
  top100SectorsContent
} from "@/src/data/top100";
import styles from "./top100.module.scss";

export const metadata: Metadata = {
  title: top100PageContent.metaTitle,
  description: top100PageContent.metaDescription,
  alternates: { canonical: "/top-100" },
  openGraph: {
    type: "article",
    locale: "fr_CD",
    url: "/top-100",
    siteName: "Light Digital Consulting",
    title: top100PageContent.metaTitle,
    description: top100PageContent.metaDescription,
    images: [{ url: top100Document.shareImage, width: 1200, height: 630, alt: top100Document.coverAlt }]
  },
  twitter: {
    card: "summary_large_image",
    title: top100PageContent.metaTitle,
    description: top100PageContent.metaDescription,
    images: [top100Document.shareImage]
  }
};

export default function Top100Page() {
  return (
    <>
      <Header />
      <main className={styles.page}>
        <Container className={styles.hero}>
          <div>
            <SectionHeading
              tone="light"
              label={top100PageContent.label}
              title={top100PageContent.title}
              className={styles.heading}
              titleAs="h1"
            />
            <Reveal delay={0.2}>
              <p className={styles.lead}>{top100PageContent.lead}</p>
              <div className={styles.actions}>
                <Button href={top100Document.file} download>
                  {top100PageContent.download}
                </Button>
                <Button href={top100Document.file} variant="secondary" newTab>
                  {top100PageContent.read}
                </Button>
              </div>
              <p className={styles.details}>{top100Document.details.join(", ")}</p>
            </Reveal>
          </div>
          <Image
            className={styles.cover}
            src={top100Document.cover}
            alt={top100Document.coverAlt}
            width={1440}
            height={1800}
            sizes="(max-width: 900px) 90vw, 460px"
            preload
          />
        </Container>

        <section className={styles.block} aria-labelledby="top-100-sectors">
          <Container>
            <SectionHeading
              id="top-100-sectors"
              tone="light"
              label={top100SectorsContent.label}
              title={top100SectorsContent.title}
            />

            {/* Une lame par personnalité, colorée selon son secteur */}
            <div className={styles.strip} aria-hidden="true">
              {top100Sectors.flatMap((sector) =>
                Array.from({ length: sector.count }, (_, index) => (
                  <span key={`${sector.id}-${index}`} className={styles[sector.id]} />
                ))
              )}
            </div>

            <ul className={styles.sectors}>
              {top100Sectors.map((sector) => (
                <li key={sector.id} className={styles[sector.id]}>
                  <p className={styles.count}>
                    {sector.count}
                    <span className={styles.srOnly}> {top100SectorsContent.countLabel}</span>
                  </p>
                  <h3>{sector.name}</h3>
                  <p className={styles.sectorBody}>{sector.description}</p>
                  <p className={styles.sectorPages}>{sector.pages}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className={styles.block} aria-labelledby="top-100-preview">
          <Container>
            <SectionHeading
              id="top-100-preview"
              tone="light"
              label={top100PreviewContent.label}
              title={top100PreviewContent.title}
            />
            <Reveal as="ul" className={styles.previews} stagger={0.08}>
              {top100PreviewContent.pages.map((page) => (
                <li key={page.number}>
                  <a
                    href={`${top100Document.file}#page=${page.number}`}
                    target="_blank"
                    rel="noopener"
                    data-cursor="Lire"
                  >
                    <Image
                      src={page.src}
                      alt={`Page ${page.number} du document`}
                      width={1440}
                      height={1800}
                      sizes="(max-width: 900px) 45vw, 280px"
                    />
                    <span>{page.caption}</span>
                  </a>
                </li>
              ))}
            </Reveal>
          </Container>
        </section>

        <section className={styles.method} aria-labelledby="top-100-method">
          <Container className={styles.methodGrid}>
            <SectionHeading
              id="top-100-method"
              label={top100MethodContent.label}
              title={top100MethodContent.title}
              className={styles.methodHeading}
            />
            <dl className={styles.methodList}>
              {top100MethodContent.items.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.body}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>

        <a className={styles.final} href={top100Document.file} download data-cursor="PDF">
          <Container className={styles.finalInner}>
            <span>
              <span className={styles.finalTitle}>{top100FinalContent.title}</span>
              <span className={styles.finalBody}>
                {top100FinalContent.body} ({top100Document.details.join(", ")})
              </span>
            </span>
            <Download aria-hidden="true" className={styles.finalIcon} />
          </Container>
        </a>
      </main>
      <Footer />
    </>
  );
}
