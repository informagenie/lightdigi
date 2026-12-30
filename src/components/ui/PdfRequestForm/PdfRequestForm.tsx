"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/src/components/ui/Button/Button";
import { contactContent } from "@/src/data/contact";
import { top100FormContent as content } from "@/src/data/top100";
import styles from "./PdfRequestForm.module.scss";

type Problem = keyof typeof content.errors;

export function PdfRequestForm({ id }: { id?: string }) {
  const fieldId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState("");
  const [problem, setProblem] = useState<Problem | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) {
      return;
    }

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    setSending(true);
    setProblem(null);

    let result = "failed";
    try {
      const response = await fetch("/api/top-100", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, news: form.get("news") === "on", website: form.get("website") })
      });
      result = ((await response.json()) as { result: string }).result;
    } catch {
      // Réseau coupé ou réponse illisible : le message d'échec s'affiche.
    }

    setSending(false);
    if (result === "ok") {
      setSentTo(email);
      return;
    }
    setProblem(result in content.errors ? (result as Problem) : "failed");
    input.current?.focus();
  };

  return (
    <div id={id} className={styles.wrap}>
      <div role="status">
        {sentTo ? (
          <div className={styles.done}>
            <p className={styles.doneTitle}>{content.successTitle}</p>
            <p>
              {content.successBefore} <strong>{sentTo}</strong>. {content.successAfter}
            </p>
            <button type="button" className={styles.again} onClick={() => setSentTo("")}>
              {content.again}
            </button>
          </div>
        ) : null}
      </div>

      {sentTo ? null : (
        <form onSubmit={onSubmit}>
          <label className={styles.label} htmlFor={`${fieldId}-email`}>
            {content.label}
          </label>
          <div className={styles.row}>
            <input
              ref={input}
              id={`${fieldId}-email`}
              className={styles.input}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              maxLength={254}
              required
              placeholder={content.placeholder}
              aria-invalid={problem === "invalid"}
              aria-describedby={`${fieldId}-note ${fieldId}-problem`}
            />
            <Button type="submit" disabled={sending}>
              {sending ? content.sending : content.submit}
            </Button>
          </div>

          <p id={`${fieldId}-problem`} className={styles.problem} role="alert">
            {problem ? content.errors[problem] : null}
            {problem === "failed" ? (
              <>
                {" "}
                <a href={`mailto:${contactContent.email}`}>{contactContent.email}</a>
              </>
            ) : null}
          </p>

          <label className={styles.check}>
            <input name="news" type="checkbox" />
            <span>{content.news}</span>
          </label>
          <p id={`${fieldId}-note`} className={styles.note}>
            {content.note}
          </p>

          <div className={styles.trap} aria-hidden="true">
            <label>
              Site web
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
        </form>
      )}
    </div>
  );
}
