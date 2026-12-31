"use client";

import { useEffect, useRef, useState } from "react";
import { Check, MessageCircle, X } from "lucide-react";
import QuantityPicker from "@/components/shop/QuantityPicker";
import {
  createReference,
  whatsappRequests,
  type Fulfillment,
  type RequestDetails,
  type RequestItem,
} from "@/lib/requests";

const STATES = ["Ogun State", "Lagos State", "Oyo State", "Osun State"];
const BRANCHES = ["Head office, Abeokuta (Ogun)", "Office & depot, Epe (Lagos)", "Office, Ibadan (Oyo)"];
const SAVED_KEY = "yusfaith-my-details";

type Saved = { name: string; fulfillment: Fulfillment; state: string; address: string; landmark: string; branch: string };

const EMPTY: Saved = { name: "", fulfillment: "Delivery", state: STATES[0], address: "", landmark: "", branch: BRANCHES[0] };

/* The customer's own details, kept on their device so the next request is quicker */
function readSaved(): Saved {
  try {
    const saved = JSON.parse(window.localStorage.getItem(SAVED_KEY) ?? "{}") as Partial<Saved>;
    return {
      ...EMPTY,
      ...saved,
      state: STATES.includes(saved.state ?? "") ? saved.state! : EMPTY.state,
      branch: BRANCHES.includes(saved.branch ?? "") ? saved.branch! : EMPTY.branch,
    };
  } catch {
    return EMPTY;
  }
}

const inputClass =
  "mt-1.5 h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 text-base text-[var(--foreground)] outline-none focus:border-[var(--gold)] focus:ring-2 focus:ring-[var(--gold)]/25 aria-[invalid=true]:border-red-600";

export default function RequestSheet({
  business,
  idPrefix,
  notesPlaceholder,
  items,
  onQuantity,
  onClose,
  onDone,
}: {
  business: string;
  idPrefix: string;
  notesPlaceholder: string;
  items: RequestItem[];
  onQuantity: (id: string, quantity: number) => void;
  onClose: () => void;
  onDone: () => void;
}) {
  const [form, setForm] = useState<Saved>(readSaved);
  const [remembered, setRemembered] = useState(() => form.name !== "");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Partial<Record<"name" | "address" | "landmark", string>>>({});
  const [ready, setReady] = useState<RequestDetails | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab" && panel.current) {
        // keep keyboard focus inside the sheet
        const all = panel.current.querySelectorAll<HTMLElement>("button, a[href], input, select, textarea");
        const first = all[0];
        const last = all[all.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      before?.focus?.();
    };
  }, [onClose]);

  function update<K extends keyof Saved>(field: K, value: Saved[K]) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const found: typeof errors = {};
    if (form.name.trim().length < 2) found.name = "Enter your name.";
    if (form.fulfillment === "Delivery") {
      if (form.address.trim().length < 5) found.address = "Enter the delivery address.";
      if (form.landmark.trim().length < 3) found.landmark = "Enter a nearby landmark, e.g. a bus stop or filling station.";
    }
    setErrors(found);
    const firstError = Object.keys(found)[0];
    if (firstError) {
      panel.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }

    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(form));
    } catch {
      // private browsing: the request still works
    }

    const details: RequestDetails = {
      reference: createReference(idPrefix),
      date: new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
      business,
      name: form.name.trim(),
      fulfillment: form.fulfillment,
      state: form.state,
      address: form.address.trim(),
      landmark: form.landmark.trim(),
      branch: form.branch,
      notes: notes.trim(),
    };
    setReady(details);
    panel.current?.scrollTo({ top: 0 });

    // More than one person to message: the next screen has a button for each
    const requests = whatsappRequests(details, items);
    if (requests.length === 1) window.open(requests[0].link, "_blank", "noopener,noreferrer");
  }

  function forget() {
    try {
      window.localStorage.removeItem(SAVED_KEY);
    } catch {
      // nothing saved
    }
    setForm(EMPTY);
    setRemembered(false);
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 sm:items-center sm:p-6" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-title"
        className="max-h-[92dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-t-3xl bg-[var(--background)] text-[var(--foreground)] outline-none sm:rounded-3xl"
      >
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border)] bg-[var(--background)] py-3 pl-6 pr-3">
          <h2 id="request-title" className="text-3xl font-semibold">
            {ready ? "One last step" : "Request price"}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-[var(--surface)]">
            <X size={20} />
          </button>
        </header>

        {ready ? (
          <SendStep details={ready} items={items} onBack={() => setReady(null)} onDone={onDone} />
        ) : items.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="font-semibold">You have removed every product.</p>
            <button type="button" onClick={onClose} className="mt-4 h-12 rounded-full bg-[#ef850f] px-7 font-bold text-[#0f1a3d]">
              Choose products
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="px-6 pb-6">
            <ul className="divide-y divide-[var(--border)]">
              {items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                  <span className="min-w-0">
                    <span className="block font-semibold leading-snug">{item.name}</span>
                    <span className="block text-sm text-[var(--muted)]">per {item.unit}</span>
                  </span>
                  <QuantityPicker name={item.name} quantity={item.quantity} onChange={(n) => onQuantity(item.id, n)} />
                </li>
              ))}
            </ul>

            <div className="mt-3 space-y-4 border-t border-[var(--border)] pt-5">
              <Field label="Your name" error={errors.name} id="name">
                <input id="request-name" name="name" className={inputClass} value={form.name} onChange={(e) => update("name", e.target.value)} autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "request-name-error" : undefined} />
              </Field>

              <Choice
                legend="Delivery or pickup"
                options={["Delivery", "Pickup"] as Fulfillment[]}
                value={form.fulfillment}
                onChange={(value) => update("fulfillment", value)}
              />

              {form.fulfillment === "Delivery" ? (
                <>
                  <Field label="State" id="state">
                    <select id="request-state" className={inputClass} value={form.state} onChange={(e) => update("state", e.target.value)}>
                      {STATES.map((state) => (
                        <option key={state}>{state}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Delivery address" error={errors.address} id="address">
                    <input id="request-address" name="address" className={inputClass} value={form.address} onChange={(e) => update("address", e.target.value)} autoComplete="street-address" aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? "request-address-error" : undefined} />
                  </Field>
                  <Field label="Nearest landmark" error={errors.landmark} id="landmark">
                    <input id="request-landmark" name="landmark" className={inputClass} value={form.landmark} onChange={(e) => update("landmark", e.target.value)} placeholder="e.g. Kuto bus stop" aria-invalid={Boolean(errors.landmark)} aria-describedby={errors.landmark ? "request-landmark-error" : undefined} />
                  </Field>
                </>
              ) : (
                <Field label="Pickup from" id="branch">
                  <select id="request-branch" className={inputClass} value={form.branch} onChange={(e) => update("branch", e.target.value)}>
                    {BRANCHES.map((branch) => (
                      <option key={branch}>{branch}</option>
                    ))}
                  </select>
                </Field>
              )}

              <Field label="Note (optional)" id="notes">
                <textarea id="request-notes" rows={2} className={`${inputClass} h-auto py-3`} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={notesPlaceholder} maxLength={500} />
              </Field>
            </div>

            <button type="submit" className="mt-6 inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#ef850f] font-bold text-[#0f1a3d] transition-colors hover:bg-[#ff9a26]">
              <MessageCircle size={19} />
              Continue to WhatsApp
            </button>
            <p className="mt-3 text-center text-sm leading-6 text-[var(--muted)]">
              No payment now. We reply with the price first.
              {remembered && (
                <>
                  {" "}
                  Your details are saved on this device.{" "}
                  <button type="button" onClick={forget} className="font-semibold text-[var(--gold-text)] underline underline-offset-2">
                    Clear them
                  </button>
                </>
              )}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

/* ---------- After "Continue" ---------- */

function SendStep({
  details,
  items,
  onBack,
  onDone,
}: {
  details: RequestDetails;
  items: RequestItem[];
  onBack: () => void;
  onDone: () => void;
}) {
  const [opened, setOpened] = useState<string[]>([]);
  const requests = whatsappRequests(details, items);
  const several = requests.length > 1;

  const button =
    "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[#ef850f] px-6 py-3 text-center font-bold text-[#0f1a3d] transition-colors hover:bg-[#ff9a26]";

  return (
    <div className="px-6 pb-6 pt-5">
      <p className="text-lg font-semibold leading-7">
        {several
          ? `Your products are handled by ${requests.length} people. Open each chat and press Send.`
          : "Press Send in WhatsApp. We only get your request after you send it."}
      </p>
      <p className="mt-2 text-[var(--muted)]">
        Your reference is <strong className="text-[var(--foreground)]">{details.reference}</strong>.
      </p>

      <div className="mt-6 space-y-3">
        {requests.map((request) => (
            <a key={request.label} href={request.link} target="_blank" rel="noopener noreferrer" onClick={() => setOpened((current) => [...current, request.label])} className={button}>
              {several && opened.includes(request.label) ? <Check size={19} className="shrink-0" /> : <MessageCircle size={19} className="shrink-0" />}
              {several ? `${request.label} (${request.items.length === 1 ? "1 product" : `${request.items.length} products`})` : "Open WhatsApp again"}
            </a>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-5">
        <button type="button" onClick={onBack} className="h-12 rounded-full font-semibold hover:bg-[var(--surface)]">
          Change something
        </button>
        <button type="button" onClick={onDone} className="h-12 rounded-full border border-[var(--border)] font-semibold hover:bg-[var(--surface)]">
          I&apos;ve sent it
        </button>
      </div>
    </div>
  );
}

/* ---------- Small form parts ---------- */

function Field({ label, error, id, children }: { label: string; error?: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={`request-${id}`} className="block text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`request-${id}-error`} className="mt-1.5 text-sm font-medium text-red-700 [[data-theme=dark]_&]:text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

function Choice<T extends string>({ legend, options, value, onChange }: { legend: string; options: T[]; value: T; onChange: (value: T) => void }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">{legend}</legend>
      <div className="mt-1.5 grid grid-cols-2 gap-1 rounded-xl bg-[var(--surface)] p-1">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className={`h-11 rounded-lg text-[15px] font-semibold transition-colors ${
              value === option ? "bg-[var(--button-bg)] text-[var(--button-text)]" : "text-[var(--foreground)] hover:bg-[var(--border)]"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
