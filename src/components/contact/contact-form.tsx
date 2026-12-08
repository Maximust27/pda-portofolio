"use client";

import { Send, ArrowUpRight, LoaderCircle, Check } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/primitives";
import { CONTACT_ACTION, CONTACT_EMAIL, CONTACT_SUBJECT, CONTACT_LIMITS, validContact, validContactResponse } from "@/lib/contact";

export type ContactLabels = {
  title: string;
  name: string;
  email: string;
  message: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  messagePlaceholder: string;
  send: string;
  sending: string;
  accepted: string;
  failed: string;
  invalid: string;
  privacy: string;
  providerDetails: string;
  verification: string;
  directEmail: string;
};

type Status = "idle" | "sending" | "accepted" | "failed" | "invalid";

export function ContactForm({ labels }: { labels: ContactLabels }) {
  const id = useId();
  const request = useRef<AbortController | null>(null);
  const mounted = useRef(false);
  const [status, setStatus] = useState<Status>("idle");
  const busy = status === "sending";

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      request.current?.abort();
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    // Native form remains functional without JS. After a failed AJAX response,
    // the visitor may explicitly choose the provider's own verification page.
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (request.current) {
      event.preventDefault();
      return;
    }
    const native = submitter instanceof HTMLElement && submitter.dataset.nativeSubmit === "true";

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const honeypot = String(data.get("_gotcha") ?? "");
    if (!validContact({ name, email, message, honeypot }) || !form.checkValidity()) {
      event.preventDefault();
      setStatus("invalid");
      form.reportValidity();
      return;
    }
    if (native) return;
    event.preventDefault();

    // Use FormData with an explicit JSON response request, as documented
    // by Formspree. The browser supplies the multipart boundary.
    const payload = new FormData();
    payload.set("name", name);
    payload.set("email", email);
    payload.set("message", message);
    payload.set("_subject", CONTACT_SUBJECT);
    payload.set("_gotcha", honeypot);
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    setStatus("sending");
    try {
      const response = await fetch(CONTACT_ACTION, {
        method: "POST",
        credentials: "omit",
        redirect: "error",
        referrerPolicy: "strict-origin-when-cross-origin",
        headers: { Accept: "application/json" },
        body: payload,
        signal: controller.signal,
      });
      if (!response.ok || !validContactResponse(await response.json())) throw new Error("Submission not confirmed");
      if (mounted.current) {
        form.reset();
        setStatus("accepted");
      }
    } catch {
      if (mounted.current) setStatus("failed");
    } finally {
      window.clearTimeout(timeout);
      if (request.current === controller) request.current = null;
    }
  }

  return (
    <form className="pda-contact-form" action={CONTACT_ACTION} method="POST" onSubmit={submit}
      aria-labelledby={`${id}-title`} aria-describedby={`${id}-privacy`} aria-busy={busy}>
      <h3 id={`${id}-title`} className="type-h3">{labels.title}</h3>
      <input type="hidden" name="_subject" value={CONTACT_SUBJECT} />
      {/* Use the provider-supported honeypot; never disable spam filtering. */}
      <div hidden aria-hidden="true"><input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></div>
      <fieldset className="pda-contact-fields" disabled={busy}>
        <div className="pda-contact-field">
          <label className="type-label" htmlFor={`${id}-name`}>{labels.name}</label>
          <input id={`${id}-name`} className="pda-field squircle pda-transition" data-shape="control" name="name" type="text" autoComplete="name" required maxLength={CONTACT_LIMITS.name} placeholder={labels.namePlaceholder} />
        </div>
        <div className="pda-contact-field">
          <label className="type-label" htmlFor={`${id}-email`}>{labels.email}</label>
          <input id={`${id}-email`} className="pda-field squircle pda-transition" data-shape="control" name="email" type="email" autoComplete="email" required maxLength={CONTACT_LIMITS.email} placeholder={labels.emailPlaceholder} />
        </div>
        <div className="pda-contact-field">
          <label className="type-label" htmlFor={`${id}-message`}>{labels.message}</label>
          <textarea id={`${id}-message`} className="pda-field pda-textarea squircle pda-transition" data-shape="control" name="message" data-native-scroll-when-overflowing required rows={5} maxLength={CONTACT_LIMITS.message} placeholder={labels.messagePlaceholder} />
        </div>
      </fieldset>
      <p id={`${id}-privacy`} className="type-caption text-secondary-text">{labels.privacy} <a className="pda-link" href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noreferrer">{labels.providerDetails} ↗</a></p>
      <Button type="submit" className="pda-contact-submit" disabled={busy}>
        {busy ? labels.sending : labels.send}
        {busy ? <LoaderCircle className="pda-contact-spinner" aria-hidden="true" /> : <Send aria-hidden="true" />}
      </Button>
      <div className="pda-contact-feedback" aria-live="polite" aria-atomic="true">
        {status === "accepted" && <p className="pda-contact-accepted type-small"><Check aria-hidden="true" />{labels.accepted}</p>}
        {status === "failed" && <p className="type-small">{labels.failed}</p>}
        {status === "invalid" && <p className="type-small">{labels.invalid}</p>}
      </div>
      {status === "failed" && <Button variant="secondary" type="submit" data-native-submit="true">{labels.verification}<ArrowUpRight aria-hidden="true" /></Button>}
      <a className="pda-link type-control pda-contact-direct" href={`mailto:${CONTACT_EMAIL}`}>{labels.directEmail} <ArrowUpRight aria-hidden="true" /></a>
    </form>
  );
}
