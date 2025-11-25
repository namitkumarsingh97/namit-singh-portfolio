import { contact } from "../constants/content";
import { sanitizeMailBody } from "../middleware/security";

export type ContactPayload = {
  name: string;
  company?: string;
  message: string;
};

const SUBJECT = "Let’s collaborate";

export const triggerContactEmail = ({ name, company = "", message }: ContactPayload) => {
  const safeBody = sanitizeMailBody([name, company, message].filter(Boolean).join("\n"));
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(
    safeBody,
  )}`;
  if (typeof window !== "undefined") {
    window.open(mailto);
  }
};
