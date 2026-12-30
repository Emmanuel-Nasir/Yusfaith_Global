"use client";

import { useEffect, useState } from "react";
import { ChevronDown, MessageCircle, Phone, X } from "lucide-react";
import { SALES_CONTACTS, telLink } from "@/data/company";
import { whatsappLink } from "@/lib/requests";

/* "Need help?": common questions, and the right person to call or message */

const QUESTIONS = [
  {
    question: "How do I get a price?",
    answer: "Pick your products, press Request price, and send the message that opens in WhatsApp. We reply with the price.",
  },
  {
    question: "How do I pay?",
    answer: "By bank transfer, before your order is dispatched or picked up. There is no payment on delivery.",
  },
  {
    question: "Do you deliver?",
    answer: "Yes, with our own trucks across Ogun, Lagos, Oyo and Osun States. The delivery cost depends on your address and is shown separately.",
  },
];

const CONTACTS = [
  { label: "Dangote cement", name: SALES_CONTACTS.dangote.name, phone: SALES_CONTACTS.dangote.phone },
  { label: "Lafarge (HBM) cement", name: SALES_CONTACTS.hbm.name, phone: SALES_CONTACTS.hbm.phone },
  { label: "Deliveries and everything else", name: SALES_CONTACTS.generalManager.name, phone: SALES_CONTACTS.generalManager.phone },
];

export default function HelpChat() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="fixed bottom-4 left-3 z-[70] flex flex-col items-start gap-3 max-lg:[[data-request-bar]_&]:bottom-20 lg:bottom-6 lg:left-6">
      {open && (
        <section
          id="help-panel"
          aria-label="Help"
          className="max-h-[min(560px,calc(100dvh-10rem))] w-[min(380px,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5 text-[var(--foreground)] shadow-2xl"
        >
          <h2 className="text-3xl font-semibold">Need help?</h2>
          <div className="mt-3 divide-y divide-[var(--border)]">
            {QUESTIONS.map(({ question, answer }) => (
              <details key={question} className="group">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 font-semibold [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-4 text-[15px] leading-6 text-[var(--muted)]">{answer}</p>
              </details>
            ))}
          </div>

          <h3 className="mt-5 text-2xl font-semibold">Talk to us</h3>
          <ul className="mt-2 divide-y divide-[var(--border)]">
            {CONTACTS.map((contact) => (
              <li key={contact.label} className="flex items-center justify-between gap-3 py-3">
                <span className="min-w-0">
                  <span className="block font-semibold leading-snug">{contact.label}</span>
                  <span className="block text-sm leading-snug text-[var(--muted)]">{contact.name}</span>
                </span>
                <span className="flex shrink-0 gap-2">
                  <a href={telLink(contact.phone)} aria-label={`Call ${contact.name}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] hover:border-[var(--gold)]">
                    <Phone size={17} />
                  </a>
                  <a
                    href={whatsappLink(contact.phone, "Hello, I have a question from the Yusfaith website.", contact.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${contact.name}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ef850f] text-[#0f1a3d] hover:bg-[#ff9a26]"
                  >
                    <MessageCircle size={18} />
                  </a>
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="help-panel"
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0f1a3d] px-5 text-sm font-bold text-white shadow-lg ring-1 ring-white/25"
      >
        {open ? <X size={18} /> : <MessageCircle size={18} />}
        {open ? "Close" : "Help"}
      </button>
    </div>
  );
}
