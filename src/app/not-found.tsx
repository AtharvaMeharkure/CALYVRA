import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="calyvra-section flex flex-col items-center justify-center text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-[#d9a441]">404</p>
      <h1 className="mt-3 text-4xl sm:text-6xl text-[#e2bd72]">Page not found</h1>
      <p className="mt-4 max-w-md text-sm opacity-80">
        The scent or page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[44px] items-center rounded-full bg-[#6e1a1e] px-6 py-3 text-sm font-bold text-white"
      >
        Return to CALYVRA
      </Link>
    </section>
  );
}
