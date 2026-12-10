"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { processContact, type SendEmail } from "@/lib/contact/process";
import { createRateLimiter } from "@/lib/contact/rate-limit";
import type { ContactResult } from "@/lib/contact/schema";

const limiter = createRateLimiter({ limit: 3, windowMs: 10 * 60 * 1000 });

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function createSender(): SendEmail | null {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return null;

  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";
  const resend = new Resend(apiKey);

  return async ({ name, email, message }) => {
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfólio: mensagem de ${name}`,
      text: `Nome: ${name}\nE-mail: ${email}\n\n${message}`,
      html: `<p><strong>Nome:</strong> ${escapeHtml(name)}<br><strong>E-mail:</strong> ${escapeHtml(email)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
    if (error) throw new Error(error.message);
  };
}

export async function sendContact(input: unknown): Promise<ContactResult> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  return processContact(input, ip, { limiter, send: createSender() });
}
