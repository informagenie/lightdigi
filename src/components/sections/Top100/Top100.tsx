import Image from "next/image";
import Link from "next/link";
import { AnimatedTitle } from "@/src/components/ui/AnimatedTitle/AnimatedTitle";
import { Button } from "@/src/components/ui/Button/Button";
import { Container } from "@/src/components/ui/Container/Container";
import { Reveal } from "@/src/components/ui/Reveal/Reveal";
import { top100Document, top100PreviewContent, top100SectionContent } from "@/src/data/top100";
import styles from "./Top100.module.scss";

export function Top100() {
  const [firstPage, secondPage] = top100PreviewContent.pages;

  return (
    <section id="top-100" className={styles.section} aria-labelledby="top-100-title">
      <Container className={styles.grid}>
        <div className={styles.copy}>
          <p className={styles.label}>{top100SectionContent.label}</p>
          <AnimatedTitle id="top-100-title" text={top100SectionContent.title} className={styles.title} />
          <Reveal delay={0.15}>
            <p className={styles.body}>{top100SectionContent.body}</p>
            <div className={styles.actions}>
              <Button href="/top-100" variant="dark">
                {top100SectionContent.primary}
              </Button>
              <Button href={top100Document.file} variant="outlineDark" download>
                {top100SectionContent.download}
              </Button>
            </div>
            <p className={styles.details}>{top100Document.details.join(", ")}</p>
          </Reveal>
        </div>

        <Reveal variant="scale">
          <Link
            href="/top-100"
            className={styles.stack}
            aria-label={top100SectionContent.primary}
            data-cursor="Ouvrir"
          >
            <Image className={styles.back} src={secondPage.src} alt="" width={1440} height={1800} sizes="360px" />
            <Image className={styles.middle} src={firstPage.src} alt="" width={1440} height={1800} sizes="360px" />
            <Image
              className={styles.cover}
              src={top100Document.cover}
              alt=""
              width={1440}
              height={1800}
              sizes="(max-width: 900px) 70vw, 400px"
            />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
