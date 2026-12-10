import { describe, expect, it, vi } from "vitest";
import { processContact } from "@/lib/contact/process";
import { createRateLimiter } from "@/lib/contact/rate-limit";
import { contactSchema } from "@/lib/contact/schema";

const valid = { name: "Ada Lovelace", email: "ada@example.com", message: "Hello, I would like to talk about a role." };

describe("contactSchema", () => {
  it("accepts a valid message and trims fields", () => {
    const parsed = contactSchema.parse({ ...valid, name: "  Ada  " });
    expect(parsed.name).toBe("Ada");
  });

  it.each([
    ["name", { ...valid, name: "A" }],
    ["email", { ...valid, email: "not-an-email" }],
    ["message", { ...valid, message: "short" }],
  ])("rejects an invalid %s with its code as message", (field, input) => {
    const result = contactSchema.safeParse(input);
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe(field);
  });
});

describe("createRateLimiter", () => {
  it("allows up to the limit inside the window, then blocks, then resets", () => {
    const limiter = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(limiter.check("ip", 0).allowed).toBe(true);
    expect(limiter.check("ip", 10).allowed).toBe(true);
    expect(limiter.check("ip", 20).allowed).toBe(false);
    expect(limiter.check("other", 20).allowed).toBe(true);
    expect(limiter.check("ip", 1001).allowed).toBe(true);
  });
});

describe("processContact", () => {
  const deps = () => ({ limiter: createRateLimiter({ limit: 3, windowMs: 60_000 }), send: vi.fn(async () => {}) });

  it("sends a valid message without the honeypot field", async () => {
    const d = deps();
    await expect(processContact({ ...valid, website: "" }, "1.1.1.1", d)).resolves.toEqual({ ok: true });
    expect(d.send).toHaveBeenCalledWith(valid);
  });

  it("returns the invalid fields", async () => {
    const result = await processContact({ name: "", email: "x", message: "" }, "ip", deps());
    expect(result).toEqual({ ok: false, error: "validation", fields: ["name", "email", "message"] });
  });

  it("silently drops honeypot submissions", async () => {
    const d = deps();
    await expect(processContact({ ...valid, website: "http://spam" }, "ip", d)).resolves.toEqual({ ok: true });
    expect(d.send).not.toHaveBeenCalled();
  });

  it("rate limits repeated submissions per client", async () => {
    const d = { ...deps(), limiter: createRateLimiter({ limit: 1, windowMs: 60_000 }) };
    await processContact(valid, "ip", d);
    await expect(processContact(valid, "ip", d)).resolves.toEqual({ ok: false, error: "rateLimited" });
  });

  it("reports unavailable when no email provider is configured", async () => {
    await expect(processContact(valid, "ip", { ...deps(), send: null })).resolves.toEqual({ ok: false, error: "unavailable" });
  });

  it("reports a generic error when the provider fails", async () => {
    const d = { ...deps(), send: vi.fn(async () => Promise.reject(new Error("boom"))) };
    await expect(processContact(valid, "ip", d)).resolves.toEqual({ ok: false, error: "generic" });
  });
});
