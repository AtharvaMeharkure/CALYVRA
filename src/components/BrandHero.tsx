'use client';

import Link from 'next/link';

interface BrandHeroProps {
  onDiscover: () => void;
}

const SIGNATURES = [
  { name: 'Gilded Queen', slug: 'gilded-queen', card: 'Queen of Hearts' },
  { name: 'Royal Aura', slug: 'royal-aura', card: 'King of Spades' },
  { name: 'Velvet Joker', slug: 'velvet-joker', card: 'The Joker' },
  { name: 'Aqua Mystique', slug: 'aqua-mystique', card: 'Ace of Spades' },
];

export function BrandHero({ onDiscover }: BrandHeroProps) {
  return (
    <section
      id="brand-hero"
      className="calyvra-section flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Ambient radial gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[min(560px,85vw)] w-[min(560px,85vw)] rounded-full bg-[radial-gradient(circle,rgba(201,160,78,0.16)_0%,rgba(110,26,30,0.08)_42%,transparent_72%)]"
      />

      {/* Subtle rotating crest ring */}
      <svg
        viewBox="0 0 600 600"
        aria-hidden="true"
        className="calyvra-spin pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(680px,115vw)] opacity-20"
      >
        <circle
          cx="300"
          cy="300"
          r="285"
          fill="none"
          stroke="#c9a04e"
          strokeWidth="1.5"
          strokeDasharray="4 14"
        />
        <circle
          cx="300"
          cy="300"
          r="250"
          fill="none"
          stroke="#e2bd72"
          strokeWidth="0.75"
          opacity="0.5"
        />
      </svg>

      <div className="relative z-[2] flex flex-col items-center max-w-2xl space-y-5">
        <span className="calyvra-reveal inline-flex items-center gap-2 rounded-full border border-[#c9a04e]/40 bg-[#120c0d]/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#e2bd72]">
          Nagpur · Cash on Delivery
        </span>

        <img
          src="/images/logo.webp"
          alt="CALYVRA — Maison de Parfum"
          style={{ animationDelay: '80ms' }}
          className="calyvra-reveal w-[min(360px,76vw)] h-auto drop-shadow-[0_20px_36px_rgba(0,0,0,0.85)]"
        />

        <div
          style={{ animationDelay: '150ms' }}
          className="calyvra-reveal h-px w-24 bg-gradient-to-r from-transparent via-[#c9a04e] to-transparent"
          aria-hidden="true"
        />

        <h1
          style={{ animationDelay: '200ms' }}
          className="calyvra-reveal text-[clamp(1.75rem,3.8vw,3.1rem)] text-[#f3e7d3]"
        >
          Four eaux de parfum crafted to linger.
        </h1>

        <p
          style={{ animationDelay: '260ms' }}
          className="calyvra-reveal max-w-md text-sm sm:text-base text-[#f3e7d3]/80 leading-relaxed"
        >
          We wait. We distil. We remember. Choose your card from our signature quartet in 10 ml, 20 ml, and 60 ml editions.
        </p>

        <div
          style={{ animationDelay: '320ms' }}
          className="calyvra-reveal pt-2 flex flex-wrap justify-center gap-3"
        >
          <button
            type="button"
            onClick={onDiscover}
            className="min-h-[44px] rounded-full bg-[#6e1a1e] border border-[#c9a04e] px-8 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(110,26,30,0.45)] hover:bg-[#822025] hover:scale-[1.02] transition-all cursor-pointer"
          >
            Discover Our Products ↓
          </button>
          <Link
            href="/about"
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#e2bd72]/50 bg-[#0c0809]/60 px-6 py-3 text-sm font-bold text-[#f3e7d3] hover:border-[#c9a04e] transition-colors"
          >
            Our Story
          </Link>
        </div>

        {/* Signature quartet quick links */}
        <div
          style={{ animationDelay: '400ms' }}
          className="calyvra-reveal pt-4 flex flex-wrap justify-center gap-2"
        >
          {SIGNATURES.map((item) => (
            <Link
              key={item.slug}
              href={`/products/${item.slug}`}
              className="rounded-full border border-[#c9a04e]/25 bg-[#120c0d]/70 px-3.5 py-1.5 text-xs text-[#f3e7d3]/80 hover:border-[#c9a04e] hover:text-[#e2bd72] transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
