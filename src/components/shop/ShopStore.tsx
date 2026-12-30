"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ArrowRight, Plus, Search } from "lucide-react";
import QuantityPicker from "@/components/shop/QuantityPicker";
import RequestSheet from "@/components/shop/RequestSheet";
import { amount } from "@/lib/requests";

/*
  THE ORDERING SCREEN
  Used by Cement, Building Materials, Truck Spare Parts and Bakery.
  1. pick products  2. fill in a short form  3. send on WhatsApp or by email
*/

export type ShopProduct = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  unit: string;
};

export type ShopConfig = {
  business: string;
  idPrefix: string; // e.g. "YC" -> YC-4K2P9Q
  title: string;
  intro: string;
  heroImage: string;
  heroPosition?: string; // which part of the photo to keep in view
  products: ShopProduct[];
  filters: string[]; // category names; "All" is added automatically
  imageFit: "cover" | "contain";
  notesPlaceholder: string;
};

const MAX_QUANTITY = 100000;

export default function ShopStore({ config }: { config: ShopConfig }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [basket, setBasket] = useState<Record<string, number>>({});
  const [sheetOpen, setSheetOpen] = useState(false);

  const closeSheet = useCallback(() => setSheetOpen(false), []);

  const products = useMemo(() => {
    const words = search.trim().toLowerCase();
    return config.products.filter(
      (p) =>
        (filter === "All" || p.category === filter) &&
        (!words || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(words))
    );
  }, [filter, search, config.products]);

  const chosen = config.products
    .filter((p) => (basket[p.id] ?? 0) > 0)
    .map((p) => ({ id: p.id, name: p.name, unit: p.unit, quantity: basket[p.id] }));

  function setQuantity(id: string, quantity: number) {
    const safe = Math.max(0, Math.min(MAX_QUANTITY, Math.floor(quantity) || 0));
    setBasket((current) => ({ ...current, [id]: safe }));
  }

  // Leave room under the page for the request bar
  const barVisible = chosen.length > 0 && !sheetOpen;
  useEffect(() => {
    document.documentElement.toggleAttribute("data-request-bar", barVisible);
    return () => document.documentElement.removeAttribute("data-request-bar");
  }, [barVisible]);

  return (
    <main className={chosen.length > 0 ? "pb-28" : ""}>
      {/* ---------- Heading ---------- */}
      <section className="relative isolate overflow-hidden bg-[#0f1a3d] text-white">
        <Image
          src={config.heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: config.heroPosition ?? "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1230]/95 via-[#0a1230]/80 to-[#0a1230]/35" />
        <div className="container-main relative py-14 sm:py-20">
          <h1 className="max-w-2xl font-heading text-5xl font-semibold leading-[1.05] sm:text-6xl">{config.title}</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/90">{config.intro}</p>
        </div>
      </section>

      {/* ---------- Search and categories ---------- */}
      <div className="sticky top-20 z-30 border-b border-[var(--border)] bg-[var(--background)]">
        <div className="container-main flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] lg:mx-0 lg:px-0" role="group" aria-label="Categories">
            {["All", ...config.filters].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
                className={`min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
                  filter === name
                    ? "bg-[var(--button-bg)] text-[var(--button-text)]"
                    : "bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--border)]"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
          {config.products.length > 12 && (
            <label className="relative block shrink-0 lg:w-64">
              <span className="sr-only">Search products</span>
              <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products"
                className="h-11 w-full rounded-full border border-[var(--border)] bg-[var(--background)] pl-10 pr-4 text-base text-[var(--foreground)] outline-none focus:border-[var(--gold)] sm:text-[15px]"
              />
            </label>
          )}
        </div>
      </div>

      {/* ---------- Products ---------- */}
      <section id="products" className="container-main py-6 sm:py-10">
        {products.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-lg font-semibold text-[var(--foreground)]">Nothing matches that search.</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setFilter("All");
              }}
              className="mt-3 min-h-11 px-4 font-semibold text-[var(--gold-text)] underline underline-offset-4"
            >
              Show all products
            </button>
          </div>
        ) : (
          <ul className="grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => {
              const quantity = basket[product.id] ?? 0;
              return (
                <li
                  key={product.id}
                  className={`flex gap-4 border-b border-[var(--border)] py-4 sm:flex-col sm:gap-0 sm:overflow-hidden sm:rounded-2xl sm:border sm:py-0 sm:transition-colors ${
                    quantity > 0 ? "sm:border-[var(--gold)]" : ""
                  }`}
                >
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-white sm:aspect-[4/3] sm:h-auto sm:w-full sm:rounded-none">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 96px, (max-width: 1024px) 50vw, 25vw"
                      className={config.imageFit === "contain" ? "object-contain p-1.5 sm:p-4" : "object-cover"}
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col sm:p-4">
                    <h2 className="font-body text-base font-bold leading-snug text-[var(--foreground)]" style={{ fontFamily: "var(--font-body)" }}>
                      {product.name}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-sm leading-5 text-[var(--muted)]">{product.description}</p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                      <span className="text-sm text-[var(--muted)]">per {product.unit}</span>
                      {quantity > 0 ? (
                        <QuantityPicker name={product.name} quantity={quantity} onChange={(n) => setQuantity(product.id, n)} />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setQuantity(product.id, 1)}
                          aria-label={`Add ${product.name}`}
                          className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[var(--gold)] px-5 text-sm font-bold text-[var(--foreground)] transition-colors hover:bg-[#ef850f] hover:text-[#0f1a3d]"
                        >
                          <Plus size={16} />
                          Add
                        </button>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* ---------- Request bar ---------- */}
      {barVisible && (
        <div className="fixed inset-x-3 bottom-3 z-[80] mx-auto flex max-w-xl items-center justify-between gap-3 rounded-full bg-[#0f1a3d] py-2 pl-5 pr-2 text-white shadow-2xl ring-1 ring-white/20">
          <span className="min-w-0 truncate text-sm font-semibold" aria-live="polite">
            {chosen.length === 1 ? `${chosen[0].name}, ${amount(chosen[0].quantity, chosen[0].unit)}` : `${chosen.length} products`}
          </span>
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#ef850f] px-5 text-[15px] font-bold text-[#0f1a3d] transition-colors hover:bg-[#ff9a26]"
          >
            Request price
            <ArrowRight size={18} />
          </button>
        </div>
      )}

      {sheetOpen && (
        <RequestSheet
          business={config.business}
          idPrefix={config.idPrefix}
          notesPlaceholder={config.notesPlaceholder}
          items={chosen}
          onQuantity={setQuantity}
          onClose={closeSheet}
          onDone={() => {
            setBasket({});
            setSheetOpen(false);
          }}
        />
      )}
    </main>
  );
}
