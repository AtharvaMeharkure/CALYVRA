import Link from 'next/link';

export function Footer() {
  return (
    <footer className="flex flex-col items-center overflow-hidden px-[5vw] pt-16 pb-8 text-center">
      <p className="text-sm text-[#f3e7d3]/85">CALYVRA, founded by Atharva Meharkure.</p>
      <nav
        className="mt-5 flex flex-wrap justify-center gap-3 text-xs"
        aria-label="Store links"
      >
        <Link
          href="/about"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#c9a04e]/40 px-4 py-2 hover:border-[#c9a04e] transition-colors"
        >
          About Us
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#c9a04e]/40 px-4 py-2 hover:border-[#c9a04e] transition-colors"
        >
          Contact Us
        </Link>
        <Link
          href="/track"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#c9a04e]/40 px-4 py-2 hover:border-[#c9a04e] transition-colors"
        >
          Track Order
        </Link>
        <Link
          href="/shipping"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#c9a04e]/40 px-4 py-2 hover:border-[#c9a04e] transition-colors"
        >
          Shipping
        </Link>
        <Link
          href="/refund"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#c9a04e]/40 px-4 py-2 hover:border-[#c9a04e] transition-colors"
        >
          Refunds
        </Link>
        <Link
          href="/privacy"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#c9a04e]/40 px-4 py-2 hover:border-[#c9a04e] transition-colors"
        >
          Privacy
        </Link>
        <Link
          href="/terms"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#c9a04e]/40 px-4 py-2 hover:border-[#c9a04e] transition-colors"
        >
          Terms
        </Link>
        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#c9a04e]/40 px-4 py-2 hover:border-[#c9a04e] transition-colors"
        >
          Contact
        </Link>
        <Link
          href="/admin"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#c9a04e]/40 px-4 py-2 hover:border-[#c9a04e] transition-colors opacity-75 hover:opacity-100"
        >
          Admin
        </Link>
      </nav>
      <img
        src="/images/logo.webp"
        alt="CALYVRA Eau de Parfum"
        className="my-8 w-[min(520px,80%)]"
      />
    </footer>
  );
}
