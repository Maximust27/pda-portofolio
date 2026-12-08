import { profile } from "../content/profile";

// Existing public portfolio recipient, reused at the owner's request.
// This is a public address, not a secret. Prefer the provider's opaque form ID
// when one has been issued; the ID must be intentionally public.
export const CONTACT_EMAIL = profile.contactEmail;
const configuredId = process.env.NEXT_PUBLIC_FORMSUBMIT_ID?.trim();
if (configuredId && !/^[a-zA-Z0-9_-]{1,128}$/.test(configuredId)) throw new Error("Invalid public FormSubmit ID");
const recipient = configuredId || CONTACT_EMAIL;

export const CONTACT_ACTION = `https://formsubmit.co/${recipient}`;
export const CONTACT_AJAX_ACTION = `https://formsubmit.co/ajax/${recipient}`;
export const CONTACT_SUBJECT = "New message from PDA. Portfolio";

const hasControl = (value: string) => [...value].some(character => { const code = character.charCodeAt(0); return code < 32 || code === 127; });
export const CONTACT_LIMITS = { name: 120, email: 254, message: 4000 } as const;
export function validContact({ name, email, message, honeypot }: { name: string; email: string; message: string; honeypot: string }) {
  return !honeypot.trim() && Boolean(name.trim() && message.trim()) &&
    name.length <= CONTACT_LIMITS.name && email.length <= CONTACT_LIMITS.email && message.length <= CONTACT_LIMITS.message &&
    !hasControl(name) && !hasControl(email) && !hasControl(message.replace(/[\r\n\t]/g, "")) &&
    /^[^\s@]+@[^\s@]+$/.test(email);
}
