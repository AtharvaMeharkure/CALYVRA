import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'About CALYVRA — Maison de Parfum, founded by Atharva Meharkure.',
};

export default function AboutPage() {
  return (
    <section className="calyvra-section mx-auto max-w-3xl space-y-6">
      <p className="text-xs uppercase tracking-[0.25em] text-[#d9a441]">About Us</p>
      <h1 className="text-4xl sm:text-6xl text-[#e2bd72]">CALYVRA — Maison de Parfum</h1>

      <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#f3e7d3]/90">
        <p>
          Founded by <b>Atharva Meharkure</b>, CALYVRA is an independent Indian fragrance house built around four distinct signatures: <i>Gilded Queen</i>, <i>Royal Aura</i>, <i>Velvet Joker</i>, and <i>Aqua Mystique</i>.
        </p>
        <p>
          Every bottle is blended to open cleanly, evolve over hours on skin, and leave a memorable trail—available in travel-ready 10 ml, signature 20 ml, and full 60 ml editions.
        </p>
      </div>

      <div className="rounded-xl border border-[#c9a04e]/40 bg-[#120c0d]/90 p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#d9a441]">Philosophy</p>
          <p className="mt-1 font-bold">We wait · We distil · We remember</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-[#d9a441]">Origin</p>
          <p className="mt-1 font-bold">Nagpur, India</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-[#d9a441]">Editions</p>
          <p className="mt-1 font-bold">10 ml · 20 ml · 60 ml</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href="/#home"
          className="inline-flex min-h-[44px] items-center rounded-full bg-[#6e1a1e] px-6 py-2.5 text-sm font-bold text-white"
        >
          Discover Our Products
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#e2bd72] px-6 py-2.5 text-sm font-bold text-[#f3e7d3]"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
