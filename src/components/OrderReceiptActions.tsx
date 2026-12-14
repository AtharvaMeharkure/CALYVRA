'use client';

import Link from 'next/link';
import { useState } from 'react';
import { formatINR } from '@/data/products';

interface OrderReceiptActionsProps {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  city: string;
  pinCode: string;
  subtotal: number;
  shipping: number;
  total: number;
  supportEmail: string;
  whatsappNumber?: string;
  items: { productName: string; ml: number; quantity: number; lineTotal: number }[];
}

export function OrderReceiptActions({
  orderNumber,
  customerName,
  customerPhone,
  city,
  pinCode,
  subtotal,
  shipping,
  total,
  supportEmail,
  whatsappNumber,
  items,
}: OrderReceiptActionsProps) {
  const [copied, setCopied] = useState(false);

  const summaryText = [
    `CALYVRA Order ${orderNumber}`,
    ...items.map(
      (i) => `• ${i.productName} (${i.ml} ml) × ${i.quantity} = ${formatINR(i.lineTotal)}`
    ),
    `Subtotal: ${formatINR(subtotal)}`,
    `Shipping: ${shipping === 0 ? 'FREE' : formatINR(shipping)}`,
    `Total (Cash on Delivery): ${formatINR(total)}`,
    '',
    `Name: ${customerName}`,
    `Mobile: ${customerPhone}`,
    `Destination: ${city} - ${pinCode}`,
  ].join('\n');

  const mailtoHref = `mailto:${encodeURIComponent(supportEmail)}?subject=${encodeURIComponent(
    `New CALYVRA Order ${orderNumber}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const cleanWa = whatsappNumber?.replace(/\D/g, '') || '';
  const waHref = cleanWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(summaryText)}`
    : '';

  function handleCopy() {
    navigator.clipboard?.writeText(summaryText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="flex flex-wrap gap-3 pt-2 print:hidden">
      {waHref && (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#6e1a1e] border border-[#c9a04e] px-6 py-2.5 text-sm font-bold text-white"
        >
          Send on WhatsApp
        </a>
      )}
      <a
        href={mailtoHref}
        className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#6e1a1e] px-6 py-2.5 text-sm font-bold text-white"
      >
        Send via Email
      </a>
      <Link
        href={`/track?order=${encodeURIComponent(orderNumber)}`}
        className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#e2bd72] px-5 py-2.5 text-sm font-bold text-[#f3e7d3]"
      >
        Track Order
      </Link>
      <button
        type="button"
        onClick={handleCopy}
        className="min-h-[44px] rounded-full border border-[#e2bd72]/70 px-5 py-2.5 text-sm font-bold text-[#f3e7d3] cursor-pointer"
      >
        {copied ? 'Copied!' : 'Copy Summary'}
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className="min-h-[44px] rounded-full border border-[#e2bd72]/50 px-5 py-2.5 text-sm font-bold text-[#f3e7d3] cursor-pointer"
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
