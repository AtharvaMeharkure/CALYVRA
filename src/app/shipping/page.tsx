import type { Metadata } from 'next';
import { SHIPPING_CONFIG, formatINR } from '@/data/products';

export const metadata: Metadata = {
  title: 'Shipping Policy',
  description: 'Shipping timelines and charges for CALYVRA orders.',
};

export default function ShippingPage() {
  return (
    <section className="calyvra-section mx-auto max-w-2xl space-y-5">
      <h1 className="text-4xl sm:text-5xl text-[#e2bd72]">Shipping Policy</h1>
      <div className="space-y-4 text-sm leading-relaxed opacity-90">
        <p>
          Orders are processed and dispatched within 1–2 business days across India.
        </p>
        <p>
          Standard shipping is {formatINR(SHIPPING_CONFIG.fee)} for orders below{' '}
          {formatINR(SHIPPING_CONFIG.freeAbove)}, and complimentary (FREE) on orders of{' '}
          {formatINR(SHIPPING_CONFIG.freeAbove)} or above.
        </p>
        <p>
          Estimated delivery time is 3–7 business days depending on your city and PIN code.
        </p>
      </div>
    </section>
  );
}
