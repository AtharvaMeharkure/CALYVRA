'use client';

import Link from 'next/link';
import { useState } from 'react';
import { formatINR } from '@/data/products';

interface OrderReceiptActionsProps {
  orderNumber: string;
  total: number;
  items: { productName: string; ml: number; quantity: number; lineTotal: number }[];
}

export function OrderReceiptActions({
  orderNumber,
  total,
  items,
}: OrderReceiptActionsProps) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    const text = [
      `CALYVRA Order ${orderNumber}`,
      ...items.map(
        (i) => `${i.productName} (${i.ml} ml) x ${i.quantity}: ${formatINR(i.lineTotal)}`
      ),
      `Total (Cash on Delivery): ${formatINR(total)}`,
    ].join('\n');

    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="flex flex-wrap gap-3 pt-2 print:hidden">
      <Link
        href={`/track?order=${encodeURIComponent(orderNumber)}`}
        className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#6e1a1e] px-6 py-2.5 text-sm font-bold text-white"
      >
        Track Order
      </Link>
      <button
        type="button"
        onClick={handleCopy}
        className="min-h-[44px] rounded-full border border-[#e2bd72] px-5 py-2.5 text-sm font-bold text-[#f3e7d3] cursor-pointer"
      >
        {copied ? 'Copied!' : 'Copy Summary'}
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className="min-h-[44px] rounded-full border border-[#e2bd72]/60 px-5 py-2.5 text-sm font-bold text-[#f3e7d3] cursor-pointer"
      >
        Print Receipt
      </button>
      <Link
        href="/"
        className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#e2bd72]/40 px-5 py-2.5 text-sm font-bold text-[#f3e7d3]/85 hover:border-[#c9a04e]"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
