'use client';

import Link from 'next/link';
import { useBag } from './BagContext';

export function Header() {
  const { totalCount, openBag } = useBag();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-[5vw] py-4"
      style={{
        paddingTop: 'calc(env(safe-area-inset-top, 0px) + 16px)',
        background: 'linear-gradient(var(--paper) 55%, transparent)',
      }}
    >
      <Link href="/" className="inline-flex items-center" aria-label="CALYVRA Home">
        <img src="/images/logo.webp" alt="CALYVRA" className="h-16 sm:h-24 w-auto" />
      </Link>
      <nav className="flex items-center gap-2 sm:gap-3" aria-label="Main navigation">
        <Link
          href="/about"
          className="hidden md:inline-flex min-h-[44px] items-center rounded-full border border-[#e2bd72]/40 px-4 py-2 text-xs font-bold text-[#f3e7d3] hover:border-[#c9a04e] transition-colors"
        >
          About Us
        </Link>
        <Link
          href="/contact"
          className="hidden md:inline-flex min-h-[44px] items-center rounded-full border border-[#e2bd72]/40 px-4 py-2 text-xs font-bold text-[#f3e7d3] hover:border-[#c9a04e] transition-colors"
        >
          Contact Us
        </Link>
        <Link
          href="/track"
          className="hidden sm:inline-flex min-h-[44px] items-center rounded-full border border-[#e2bd72]/50 px-4 py-2 text-xs font-bold text-[#f3e7d3] hover:border-[#c9a04e] transition-colors"
        >
          Track Order
        </Link>
        <button
          id="bag"
          type="button"
          onClick={openBag}
          className="min-h-[44px] rounded-full border border-[#e2bd72] px-5 py-2 text-sm font-bold text-[#f3e7d3] hover:border-[#c9a04e] transition-colors cursor-pointer"
        >
          Bag ({totalCount})
        </button>
      </nav>
    </header>
  );
}
