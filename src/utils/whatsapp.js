import { CONTACT_INFO } from "../data/siteConfig";

export const WHATSAPP_NUMBER = `91${CONTACT_INFO.phone}`;

export function buildWhatsAppUrl(fields, title = "Enquiry") {
  const lines = Object.entries(fields)
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim())
    .map(([label, value]) => `${label}: ${String(value).trim()}`);
  const message = [`pREcure ${title}`, "", ...lines].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(fields, title = "Enquiry") {
  const url = buildWhatsAppUrl(fields, title);
  window.open(url, "_blank", "noopener,noreferrer");
  return url;
}
