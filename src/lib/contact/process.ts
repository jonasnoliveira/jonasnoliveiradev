import { contactSchema, type ContactErrorCode, type ContactInput, type ContactResult } from "./schema";
import type { RateLimiter } from "./rate-limit";

export type SendEmail = (message: Omit<ContactInput, "website">) => Promise<void>;

export type ProcessDeps = {
  limiter: RateLimiter;
  send: SendEmail | null;
};

/**
 * Validates, filters spam and sends a contact message.
 * Pure apart from its injected dependencies, so it is unit-testable.
 */
export async function processContact(raw: unknown, clientKey: string, deps: ProcessDeps): Promise<ContactResult> {
  const parsed = contactSchema.safeParse(raw);

  if (!parsed.success) {
    const fields = [
      ...new Set(
        parsed.error.issues
          .map((issue) => issue.path[0])
          .filter((p): p is ContactErrorCode => p === "name" || p === "email" || p === "message"),
      ),
    ];
    return { ok: false, error: "validation", fields };
  }

  const { website, ...message } = parsed.data;

  // Honeypot filled: pretend success so bots learn nothing.
  if (website && website.trim() !== "") return { ok: true };

  if (!deps.limiter.check(clientKey).allowed) return { ok: false, error: "rateLimited" };

  if (!deps.send) return { ok: false, error: "unavailable" };

  try {
    await deps.send(message);
    return { ok: true };
  } catch {
    return { ok: false, error: "generic" };
  }
}
