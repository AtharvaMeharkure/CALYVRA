import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for CALYVRA — Maison de Parfum.',
};

export default function TermsPage() {
  return (
    <section className="calyvra-section mx-auto max-w-2xl space-y-5">
      <h1 className="text-4xl sm:text-5xl text-[#e2bd72]">Terms of Service</h1>
      <div className="space-y-4 text-sm leading-relaxed opacity-90">
        <p>
          All fragrances are sold for personal use. Prices and stock availability are subject to change without prior notice, though confirmed orders are honoured at the booked price.
        </p>
        <p>
          CALYVRA reserves the right to cancel orders with invalid delivery details or unreachable phone numbers.
        </p>
      </div>
    </section>
  );
}
