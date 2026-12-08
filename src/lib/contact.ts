import { profile } from "../content/profile";

// Owner-provided public form identifier. This is not an API key.
// The optional build-time override lets previews use a separate test form.
export const CONTACT_EMAIL = profile.contactEmail;
export function formspreeAction(value: string | undefined) {
  const id = value?.trim() || "xwlbpqed";
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(id)) throw new Error("Invalid public Formspree ID");
  return `https://formspree.io/f/${id}`;
}
export const CONTACT_ACTION = formspreeAction(process.env.NEXT_PUBLIC_FORMSPREE_ID);
export const CONTACT_SUBJECT = "New message from PDA. Portfolio";

// Formspree documents HTTP 2xx as success with Accept: application/json.
// Reject malformed JSON and explicit error payloads as well; acceptance by
// the provider does not establish email delivery.
export function validContactResponse(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return !("error" in value) && !("errors" in value) && !("ok" in value && value.ok !== true);
}

const hasControl = (value: string) => [...value].some(character => { const code = character.charCodeAt(0); return code < 32 || code === 127; });
export const CONTACT_LIMITS = { name: 120, email: 254, message: 4000 } as const;
export function validContact({ name, email, message, honeypot }: { name: string; email: string; message: string; honeypot: string }) {
  return !honeypot.trim() && Boolean(name.trim() && message.trim()) &&
    name.length <= CONTACT_LIMITS.name && email.length <= CONTACT_LIMITS.email && message.length <= CONTACT_LIMITS.message &&
    !hasControl(name) && !hasControl(email) && !hasControl(message.replace(/[\r\n\t]/g, "")) &&
    /^[^\s@]+@[^\s@]+$/.test(email);
}
