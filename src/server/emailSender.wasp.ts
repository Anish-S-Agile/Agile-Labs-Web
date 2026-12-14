import { type EmailSender } from "@wasp.sh/spec";

export const emailSender: EmailSender = {
  // "Dummy" (console-log emails) isn't allowed in production builds, so this
  // points at SMTP with placeholder creds (see SMTP_* in .env.server) until a
  // real provider is wired up. Auth emails will fail to send until then, but
  // the rest of the app works fine.
  provider: "SMTP",
  defaultFrom: {
    name: "Axpert",
    email: "me@example.com",
  },
};
