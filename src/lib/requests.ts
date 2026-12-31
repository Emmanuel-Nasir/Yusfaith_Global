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
  date: string;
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
  const body = BETA.on ? `[Website test, for: ${recipient}]\n\n${text}` : text;
  return `https://wa.me/${number}?text=${encodeURIComponent(body)}`;
}

/** Bold in WhatsApp. Stars typed by the customer are removed so they cannot break it. */
export function bold(text: string) {
  return `*${text.replace(/\*/g, "").replace(/\s+/g, " ").trim()}*`;
}

/** A bold heading in capitals */
export function heading(text: string) {
  return bold(text.toUpperCase());
}

/* The WhatsApp message staff receive. Edit the wording here. */
export function requestMessage(details: RequestDetails, items: RequestItem[]) {
  const delivery = details.fulfillment === "Delivery";
  const lines = [
    heading("New price request"),
    `Reference: ${bold(details.reference)}`,
    `Date: ${details.date}`,
    `Business: ${details.business}`,
    "",
    `Good day. My name is ${bold(details.name)}. Please send me your price for the following:`,
    "",
    heading(items.length === 1 ? "Product" : `Products (${items.length})`),
    ...items.map((item, index) => `${index + 1}. ${item.name}: ${bold(amount(item.quantity, item.unit))}`),
    "",
  ];

  if (delivery) {
    lines.push(
      heading("Deliver to"),
      `Address: ${details.address}`,
      `Nearest landmark: ${details.landmark}`,
      `State: ${details.state}`
    );
  } else {
    lines.push(heading("Pickup from"), details.branch);
  }

  if (details.notes) lines.push("", heading("Note"), details.notes);

  lines.push(
    "",
    heading("Please reply with"),
    items.length === 1 ? "- Price of the product" : "- Price of each product",
    ...(delivery ? ["- Delivery cost to my address"] : []),
    "- Total amount to pay",
    delivery ? "- When you can deliver" : "- When I can pick it up",
    "",
    "Thank you."
  );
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
