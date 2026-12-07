import { profile } from "@/content/profile";

// Existing public portfolio recipient, reused at the owner's request.
// This is a public address, not a secret. Prefer the provider's opaque form ID
// when one has been issued; the ID must be intentionally public.
export const CONTACT_EMAIL = profile.contactEmail;
const configuredId = process.env.NEXT_PUBLIC_FORMSUBMIT_ID?.trim();
const recipient = configuredId && /^[a-zA-Z0-9_-]+$/.test(configuredId)
  ? configuredId
  : CONTACT_EMAIL;

export const CONTACT_ACTION = `https://formsubmit.co/${recipient}`;
export const CONTACT_AJAX_ACTION = `https://formsubmit.co/ajax/${recipient}`;
export const CONTACT_SUBJECT = "New message from PDA. Portfolio";
