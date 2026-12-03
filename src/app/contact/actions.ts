"use server";

import { siteConfig } from "@/config/site";
import { enquiry } from "@/content/contact";

export type EnquiryField = "name" | "email" | "website" | "services" | "message" | "consent";

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<EnquiryField, string>> }
  | { status: "sent" }
  | { status: "unavailable"; message: string };

const MAX = { short: 200, message: 5000 };
const serviceOptions: readonly string[] = enquiry.services.rows.flat();
const budgetOptions: readonly string[] = enquiry.budget.options;

/**
 * Validates the project enquiry and forwards it by email.
 *
 * Delivery uses the Resend HTTP API when RESEND_API_KEY, CONTACT_TO_EMAIL and
 * CONTACT_FROM_EMAIL are set. Until then the action reports that the form is
 * not connected, so no enquiry is silently lost.
 */
export async function sendEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Honeypot: real visitors never see or fill this field.
  if (text(formData, "company_url")) return { status: "sent" };

  const data = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    company: text(formData, "company"),
    website: text(formData, "website"),
    services: formData
      .getAll("services")
      .map(String)
      .filter((s) => serviceOptions.includes(s)),
    budget: budgetOptions.includes(text(formData, "budget")) ? text(formData, "budget") : "",
    message: text(formData, "message"),
    consent: formData.get("consent") === "on",
  };

  const errors: Partial<Record<EnquiryField, string>> = {};
  if (!data.name || data.name.length > MAX.short) errors.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || data.email.length > MAX.short)
    errors.email = "Please enter a valid email address.";
  if (data.website && !isUrl(data.website)) errors.website = "Please enter a full web address, starting with https://";
  if (data.services.length === 0) errors.services = "Please choose at least one option.";
  if (!data.message || data.message.length > MAX.message)
    errors.message = "Please tell us a little about your project.";
  if (!data.consent) errors.consent = "Please confirm you agree so we can reply.";
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  const fallback = `We couldn’t send your enquiry just now. Please email us at ${siteConfig.contact.email}.`;
  if (!apiKey || !to || !from) return { status: "unavailable", message: fallback };

  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || "-"}`,
    `Website: ${data.website || "-"}`,
    `Services: ${data.services.join(", ")}`,
    `Budget: ${data.budget || "-"}`,
    "",
    data.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New project enquiry from ${data.name}`,
        text: body,
      }),
    });
    if (!res.ok) return { status: "unavailable", message: fallback };
  } catch {
    return { status: "unavailable", message: fallback };
  }

  return { status: "sent" };
}

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function isUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}
