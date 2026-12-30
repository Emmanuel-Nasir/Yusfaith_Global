/*
  CUSTOMER REQUESTS
  Turns what a customer picked into a ready-written WhatsApp message.
  The customer presses Send themselves, and nothing is stored on a server.

  Who receives a WhatsApp request (numbers are in src/data/company.ts):
  - Dangote cement        -> Head of Sales, Dangote
  - HBM / Lafarge cement  -> Head of Sales, Lafarge
  - everything else       -> General Manager

  While BETA.on is true, messages are marked "[Website test]".
*/
import { BETA, SALES_CONTACTS, toWhatsAppNumber } from "@/data/company";

export type Fulfillment = "Delivery" | "Pickup";

export type RequestItem = { id: string; name: string; unit: string; quantity: number };

export type RequestDetails = {
  reference: string;
  business: string;
  name: string;
  fulfillment: Fulfillment;
  state: string;
  address: string;
  landmark: string;
  branch: string;
  notes: string;
};

type Contact = (typeof SALES_CONTACTS)[keyof typeof SALES_CONTACTS];

export function createReference(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "0")}`;
}

export function amount(quantity: number, unit: string) {
  if (quantity === 1) return `1 ${unit}`;
  // "bag" -> "bags", "box of 6" -> "boxes of 6", "20-litre keg" -> "20-litre kegs"
  const [thing, size] = unit.split(" of ");
  const plural = thing === "loaf" ? "loaves" : /(s|x|ch|sh)$/.test(thing) ? `${thing}es` : `${thing}s`;
  return `${quantity.toLocaleString("en-NG")} ${plural}${size ? ` of ${size}` : ""}`;
}

/** A WhatsApp link. In the beta the message is marked as a test. */
export function whatsappLink(phone: string, text: string, recipient = "Yusfaith") {
  const number = toWhatsAppNumber(BETA.on && BETA.whatsapp ? BETA.whatsapp : phone);
  const body = BETA.on ? `[Website test, for: ${recipient}]\n${text}` : text;
  return `https://wa.me/${number}?text=${encodeURIComponent(body)}`;
}

export function requestMessage(details: RequestDetails, items: RequestItem[]) {
  const lines = [
    `Price request ${details.reference}`,
    details.business,
    "",
    ...items.map((item) => `- ${item.name}: ${amount(item.quantity, item.unit)}`),
    "",
    details.fulfillment === "Delivery"
      ? `Delivery to: ${details.address}, near ${details.landmark} (${details.state})`
      : `Pickup from: ${details.branch}`,
    `Name: ${details.name}`,
  ];
  if (details.notes) lines.push(`Notes: ${details.notes}`);
  lines.push("", "Please send me the price, including any delivery cost.");
  return lines.join("\n");
}

function contactFor(productId: string): Contact {
  if (productId.startsWith("dangote")) return SALES_CONTACTS.dangote;
  if (productId.startsWith("hbm")) return SALES_CONTACTS.hbm;
  return SALES_CONTACTS.generalManager;
}

/** One WhatsApp link per person, each listing only the items they handle. */
export function whatsappRequests(details: RequestDetails, items: RequestItem[]) {
  const groups = new Map<Contact, RequestItem[]>();
  for (const item of items) {
    const contact = contactFor(item.id);
    groups.set(contact, [...(groups.get(contact) ?? []), item]);
  }
  return [...groups].map(([contact, own]) => ({
    label: contact.label,
    items: own,
    link: whatsappLink(contact.phone, requestMessage(details, own), contact.label),
  }));
}
