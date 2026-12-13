import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Returns & Refunds',
  description: 'Return and refund policy for CALYVRA fragrances.',
};

export default function RefundPage() {
  const email = process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'care@calyvra.in';
  return (
    <section className="calyvra-section mx-auto max-w-2xl space-y-5">
      <h1 className="text-4xl sm:text-5xl text-[#e2bd72]">Returns &amp; Refunds</h1>
      <div className="space-y-4 text-sm leading-relaxed opacity-90">
        <p>
          For hygiene and product integrity reasons, opened or used perfume bottles cannot be returned.
        </p>
        <p>
          If your bottle arrives damaged, broken, or leaking, please email {email} within 48 hours of delivery with your Order ID and an unboxing photo for a free replacement or full refund.
        </p>
      </div>
    </section>
  );
}
