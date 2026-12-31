import Image from "next/image";
import SendOptions from "@/components/shop/SendOptions";

/*
  REAL ESTATE
  A short introduction and an enquiry until Yusfaith supplies real properties,
  prices and photos.
*/

// The customer fills in the blanks inside WhatsApp
const ENQUIRY = [
  "*PROPERTY ENQUIRY*",
  "",
  "Good day. I would like to ask about a property. Here is what I need:",
  "",
  "*Type (house, apartment or land):* ",
  "*Buy or rent:* ",
  "*Location:* ",
  "*Budget:* ",
  "*My name:* ",
  "",
  "Please tell me what is available and when I can visit. Thank you.",
].join("\n");

export default function RealEstateContent() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-[#0f1a3d] text-white">
        <Image src="/images/real-estate/real-estate-hero.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1230]/95 via-[#0a1230]/80 to-[#0a1230]/30" />
        <div className="container-main relative py-20 sm:py-28">
          <h1 className="max-w-2xl font-heading text-5xl font-semibold leading-[1.05] sm:text-6xl">
            Property from a company that knows building
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/90">
            Yusfaith Real Estate is part of the same group that supplies cement
            and building materials across Ogun, Lagos, Oyo and Osun States.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/real-estate/real-estate-development.jpg"
              alt="Homes under construction"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-heading text-4xl font-semibold text-[var(--foreground)] sm:text-5xl">
              What are you looking for?
            </h2>
            <p className="mb-8 mt-4 max-w-lg text-base leading-8 text-[var(--muted)]">
              Send us the type of property, the location and your budget. Our
              team will tell you what is available and arrange a visit.
            </p>
            <SendOptions message={ENQUIRY} />
          </div>
        </div>
      </section>
    </main>
  );
}
