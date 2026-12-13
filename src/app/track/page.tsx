'use client';

import { Suspense, useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { formatINR } from '@/data/products';

interface TrackedOrder {
  orderNumber: string;
  status: string;
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: string;
  city: string;
  pinCode: string;
  createdAt: string;
  items: { productName: string; ml: number; quantity: number; lineTotal: number }[];
}

function TrackOrderInner() {
  const searchParams = useSearchParams();
  const initial = searchParams.get('order') || '';
  const [query, setQuery] = useState(initial);
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function lookup(orderNum: string) {
    const clean = orderNum.trim();
    if (!clean) return;
    setLoading(true);
    setError('');
    setOrder(null);
    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Order not found.');
      } else {
        setOrder(data.order);
      }
    } catch {
      setError('Could not look up order.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (initial) lookup(initial);
  }, [initial]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    lookup(query);
  };

  return (
    <section className="calyvra-section mx-auto max-w-2xl">
      <h1 className="text-4xl sm:text-5xl text-[#e2bd72]">Track Your Order</h1>
      <p className="mt-3 text-sm opacity-80">
        Enter your CALYVRA order number (for example, <code>CAL-20261213-1234</code>).
      </p>

      <form onSubmit={onSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Order ID (e.g. CAL-20261213-1234)"
          className="flex-1 rounded-full border border-[#c9a04e]/60 bg-[#120c0d] px-5 py-3 text-sm text-[#f3e7d3]"
        />
        <button
          type="submit"
          disabled={loading}
          className="min-h-[44px] rounded-full bg-[#6e1a1e] px-7 py-3 text-sm font-bold text-white cursor-pointer"
        >
          {loading ? 'Checking...' : 'Track'}
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-4 text-sm font-bold text-red-400">
          {error}
        </p>
      )}

      {order && (
        <div className="mt-8 rounded-xl border border-[#c9a04e]/50 bg-[#120c0d]/90 p-6 space-y-4 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#c9a04e]/30 pb-3">
            <div>
              <p className="text-xs opacity-70">Order Number</p>
              <p className="text-lg font-bold text-[#e2bd72]">{order.orderNumber}</p>
            </div>
            <span className="rounded-full border border-[#c9a04e] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#e2bd72]">
              {order.status}
            </span>
          </div>

          <div className="space-y-2">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span>
                  {item.productName} ({item.ml} ml × {item.quantity})
                </span>
                <span>{formatINR(item.lineTotal)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-[#c9a04e]/30 pt-3 space-y-1">
            <div className="flex justify-between">
              <span>Shipping ({order.city} - {order.pinCode})</span>
              <span>{order.shipping === 0 ? 'FREE' : formatINR(order.shipping)}</span>
            </div>
            <div className="flex justify-between font-bold text-base">
              <span>Total ({order.paymentMethod})</span>
              <span>{formatINR(order.total)}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<section className="calyvra-section">Loading...</section>}>
      <TrackOrderInner />
    </Suspense>
  );
}
