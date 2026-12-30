"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/src/components/ui/Button/Button";
import { Container } from "@/src/components/ui/Container/Container";
import { MarqueeBand } from "@/src/components/ui/MarqueeBand/MarqueeBand";
import { Reveal } from "@/src/components/ui/Reveal/Reveal";
import { SectionHeading } from "@/src/components/ui/SectionHeading/SectionHeading";
import { contactContent } from "@/src/data/contact";
import { finalCta } from "@/src/data/home";
import styles from "./FinalCTA.module.scss";

type Problem = keyof typeof finalCta.form.errors;

export function FinalCTA() {
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState("");
  const [problem, setProblem] = useState<Problem | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) {
      return;
    }

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    setSending(true);
    setSentTo("");
    setProblem(null);

    let result = "failed";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(fields)
      });
      result = ((await response.json()) as { result: string }).result;
    } catch {
      // Réseau coupé ou réponse illisible : le message d'échec s'affiche.
    }

    setSending(false);
    if (result === "ok") {
      setSentTo(String(fields.email).trim());
      form.reset();
      return;
    }
    setProblem(result in finalCta.form.errors ? (result as Problem) : "failed");
  };

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-title">
      <MarqueeBand text={finalCta.marquee} className={styles.marquee} />

      <Container>
        <div className={styles.layout}>
          <Reveal className={styles.copy}>
            <SectionHeading id="contact-title" tone="light" label={finalCta.label} title={finalCta.title} />
            <p className={styles.lead}>{finalCta.body}</p>
          </Reveal>

          <Reveal className={styles.formWrap} delay={0.1} variant="scale">
            <form className={styles.form} onSubmit={onSubmit}>
              <p className={styles.formLabel}>{finalCta.form.label}</p>

              <div className={styles.row}>
                <label className={styles.field}>
                  <span>{finalCta.form.name}</span>
                  <input name="name" type="text" autoComplete="name" maxLength={120} required placeholder={finalCta.form.namePlaceholder} />
                </label>
                <label className={styles.field}>
                  <span>{finalCta.form.email}</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    placeholder={finalCta.form.emailPlaceholder}
                  />
                </label>
              </div>

              <label className={styles.field}>
                <span>{finalCta.form.phone}</span>
                <input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder={finalCta.form.phonePlaceholder} />
              </label>

              <label className={styles.field}>
                <span>{finalCta.form.message}</span>
                <textarea
                  name="message"
                  required
                  maxLength={5000}
                  rows={5}
                  placeholder={finalCta.form.messagePlaceholder}
                />
              </label>

              <div className={styles.submitRow}>
                <Button type="submit" data-cursor="Envoyer" disabled={sending}>
                  {sending ? finalCta.form.sending : finalCta.action}
                </Button>
                <div className={styles.status} role="status">
                  {sentTo ? (
                    <>
                      {finalCta.form.success} <strong>{sentTo}</strong>.
                    </>
                  ) : null}
                </div>
                <p className={styles.problem} role="alert">
                  {problem ? finalCta.form.errors[problem] : null}
                  {problem === "failed" ? (
                    <>
                      {" "}
                      <a href={`mailto:${contactContent.email}`}>{contactContent.email}</a>
                    </>
                  ) : null}
                </p>
              </div>

              <div className={styles.trap} aria-hidden="true">
                <label>
                  Site web
                  <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
