import { z } from "zod";

/** Error codes double as messages; the UI translates them per locale. */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "name").max(80, "name"),
  email: z.email("email").trim().max(160, "email"),
  message: z.string().trim().min(10, "message").max(2000, "message"),
  /** Honeypot: hidden from people, bots tend to fill it. */
  website: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactErrorCode = "name" | "email" | "message";

export type ContactResult =
  | { ok: true }
  | { ok: false; error: "validation" | "rateLimited" | "unavailable" | "generic"; fields?: ContactErrorCode[] };
