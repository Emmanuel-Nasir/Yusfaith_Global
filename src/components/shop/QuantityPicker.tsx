"use client";

import { useState } from "react";
import { Minus, Plus, X } from "lucide-react";

/* ---------- − 12 + ---------- */

export default function QuantityPicker({
  name,
  quantity,
  onChange,
}: {
  name: string;
  quantity: number;
  onChange: (quantity: number) => void;
}) {
  // While typing, the box may be empty for a moment without removing the product
  const [typing, setTyping] = useState<string | null>(null);
  return (
    <div className="flex h-11 items-center rounded-full bg-[var(--surface)] ring-1 ring-[var(--border)]">
      <button
        type="button"
        aria-label={quantity === 1 ? `Remove ${name}` : `One less ${name}`}
        onClick={() => onChange(quantity - 1)}
        className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--foreground)] hover:bg-[var(--border)]"
      >
        {quantity === 1 ? <X size={16} /> : <Minus size={16} />}
      </button>
      <input
        inputMode="numeric"
        aria-label={`Quantity of ${name}`}
        value={typing ?? String(quantity)}
        onFocus={(e) => e.target.select()}
        onChange={(e) => {
          const digits = e.target.value.replace(/\D/g, "").slice(0, 6);
          setTyping(digits);
          if (Number(digits) > 0) onChange(Number(digits));
        }}
        onBlur={() => setTyping(null)}
        className="h-9 w-14 bg-transparent text-center text-base font-bold text-[var(--foreground)] outline-none focus:rounded focus:ring-2 focus:ring-[var(--gold)]"
      />
      <button
        type="button"
        aria-label={`One more ${name}`}
        onClick={() => onChange(quantity + 1)}
        className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--foreground)] hover:bg-[var(--border)]"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
