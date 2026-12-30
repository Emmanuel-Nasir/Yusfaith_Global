
import Link from "next/link";
import Image from "next/image";

import {
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";

import { COMPANY } from "@/data/company";

const businesses = [
  { name: "Cement Depot", href: "/cement" },
  { name: "Building Materials", href: "/building-materials" },
  { name: "Logistics", href: "/logistics" },
  { name: "Real Estate", href: "/real-estate" },
  { name: "Bakery", href: "/bakery" },
];

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Businesses", href: "/businesses" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];
export default function Footer() {
  return (
    <footer className="bg-[#0b1629] text-white">
      <div className="container-main py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="mb-6 flex items-center gap-3"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white">
                <Image
                  src="/images/corporate/Official Yusfaith Company Logo.png"
                  alt="Yusfaith company logo"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>

              <span className="text-sm font-bold leading-5 tracking-wide text-[#ff9a26]">
                YUSFAITH GLOBAL
                <br />
                ENTERPRISES
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-white/70">
              From building solutions to bakery: cement, building
              materials, logistics, real estate and fresh bakes.
            </p>

            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#ff9a26]">
              Building Trust. Creating Possibilities.
            </p>
          </div>

          {/* Business links */}
          <div>
            <h3 className="mb-6 font-heading text-2xl font-semibold text-[#ff9a26]">
              Our Businesses
            </h3>

            <ul className="space-y-4">
              {businesses.map((business) => (
                <li key={business.name}>
                  <Link
                    href={business.href}
                    className="inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-[#ff9a26]"
                  >
                    {business.name}
                    <ArrowUpRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 font-heading text-2xl font-semibold text-[#ff9a26]">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition hover:text-[#ff9a26]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 font-heading text-2xl font-semibold text-[#ff9a26]">
              Contact & Locations
            </h3>

            <div className="space-y-5 text-sm leading-7 text-white/75">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-1 shrink-0 text-[#ff9a26]"
                />
                <div>
                  <p className="font-semibold text-white">
                    Ogun State (Head Office)
                  </p>
                  <p>
                    KM 6, Lagos–Abeokuta Expressway,
                    Ile-Ise Awo, beside Sholanke
                    Filling Station, Abeokuta,
                    Ogun State.
                  </p>
                </div>
              </div>

              <div>
                <p className="font-semibold text-white">
                  Lagos State (Epe)
                </p>
                <p>
                  No. 33/34 Lagos Road, beside
                  Benjude Supermarket, Epe.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">
                  Oyo State (Ibadan)
                </p>
                <p>Adeoyo, off Ring Road, Ibadan.</p>
              </div>

              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex items-center gap-2 break-all text-[#ff9a26] hover:underline"
              >
                <Mail size={16} className="shrink-0" />
                {COMPANY.email}
              </a>
            </div>
          </div>
        </div>

        {/* Social media links go here once Yusfaith supplies the official pages */}

        {/* Copyright Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/20 pt-7 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © 2026 Yusfaith Global Enterprises / Olasunkanmi Global Enterprise.
            All rights reserved.
          </p>

          <p>Quality • Reliability • Growth</p>
        </div>
      </div>
    </footer>
  );
}
