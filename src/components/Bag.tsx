'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SHIPPING_CONFIG, formatINR, getFullName } from '@/data/products';
import { isNagpurDelivery } from '@/lib/sanitize';
import { useBag } from './BagContext';

type BagView = 'bag' | 'checkout' | 'confirmed';

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  subtotal: number;
  shipping: number;
  total: number;
  items: { productName: string; ml: number; quantity: number; lineTotal: number }[];
}

export function Bag() {
  const {
    items,
    isOpen,
    subtotal,
    shipping,
    total,
    closeBag,
    updateQty,
    removeItem,
    clearBag,
    resolveProduct,
  } = useBag();

  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<BagView>('bag');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (isOpen && !dlg.open) {
      setError('');
      if (view === 'confirmed' && items.length > 0) {
        setView('bag');
      }
      dlg.showModal();
    } else if (!isOpen && dlg.open) {
      dlg.close();
    }
  }, [isOpen, items.length, view]);

  async function handleCheckout(e: FormEvent) {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedAddress = address.trim();
    const trimmedCity = city.trim();
    const trimmedPin = pinCode.trim();

    if (!trimmedName) return setError('Please enter your full name.');
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return setError('Please enter a valid email address.');
    }
    if (!/^\d{10}$/.test(trimmedPhone)) {
      return setError('Please enter a valid 10-digit mobile number.');
    }
    if (!trimmedAddress || !trimmedCity) {
      return setError('Please enter your complete street address and city.');
    }
    if (!/^\d{6}$/.test(trimmedPin)) {
      return setError('Please enter a valid 6-digit PIN code.');
    }
    if (!isNagpurDelivery(trimmedCity, trimmedPin)) {
      return setError('Sorry, we are not available here — currently we deliver only in Nagpur (PIN 440xxx / 441xxx).');
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: trimmedName,
          customerEmail: trimmedEmail,
          customerPhone: trimmedPhone,
          address: trimmedAddress,
          city: trimmedCity,
          pinCode: trimmedPin,
          items: items.map((i) => ({ slug: i.slug, ml: i.ml, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not place order.');
        return;
      }

      setConfirmed(data.order);
      clearBag();
      closeBag();
      const mailFlag = data.emailStatus?.ownerSent ? '1' : '0';
      const mailReason = data.emailStatus?.reason
        ? `&mailReason=${encodeURIComponent(data.emailStatus.reason)}`
        : '';
      router.push(
        `/order-received/${encodeURIComponent(data.order.orderNumber)}?mail=${mailFlag}${mailReason}`
      );
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleCopy() {
    if (!confirmed) return;
    const summary = [
      `CALYVRA Order ${confirmed.orderNumber}`,
      ...confirmed.items.map(
        (i) => `${i.productName} (${i.ml} ml) x ${i.quantity}: ${formatINR(i.lineTotal)}`
      ),
      `Total (Cash on Delivery): ${formatINR(confirmed.total)}`,
    ].join('\n');
    navigator.clipboard?.writeText(summary).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const freeLeft = SHIPPING_CONFIG.freeAbove - subtotal;

  return (
    <dialog
      id="cart-dialog"
      ref={dialogRef}
      aria-label="Shopping bag"
      onClick={(e) => {
        if (e.target === dialogRef.current) closeBag();
      }}
      onClose={closeBag}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-serif text-[#f3e7d3]">
          {view === 'confirmed'
            ? 'Order Confirmed'
            : view === 'checkout'
              ? 'Checkout'
              : 'Your bag'}
        </h2>
        <button
          type="button"
          onClick={closeBag}
          className="min-h-[44px] rounded-full border border-[#e2bd72] px-4 py-2 text-xs font-bold cursor-pointer"
        >
          Close
        </button>
      </div>

      {view === 'confirmed' && confirmed ? (
        <div className="space-y-4 text-sm">
          <div className="rounded-lg border border-[#c9a04e]/60 bg-[#1a1112] p-4 space-y-1">
            <p className="font-bold text-[#e2bd72]">Order ID: {confirmed.orderNumber}</p>
            <p>Thank you, {confirmed.customerName}. Your Cash on Delivery order is confirmed.</p>
          </div>
          <div className="space-y-2">
            {confirmed.items.map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span>
                  {item.productName} ({item.ml} ml × {item.quantity})
                </span>
                <span>{formatINR(item.lineTotal)}</span>
              </div>
            ))}
            <div className="flex justify-between border-t border-[#c9a04e]/30 pt-2 font-bold">
              <span>Total (COD)</span>
              <span>{formatINR(confirmed.total)}</span>
            </div>
          </div>
          <Link
            href={`/track?order=${encodeURIComponent(confirmed.orderNumber)}`}
            onClick={closeBag}
            className="block w-full min-h-[44px] rounded-full bg-[#6e1a1e] text-white text-center font-bold py-3"
          >
            Track Order Status
          </Link>
          <button
            type="button"
            onClick={handleCopy}
            className="w-full min-h-[44px] rounded-full border border-[#e2bd72] py-3 font-bold cursor-pointer"
          >
            {copied ? 'Copied!' : 'Copy Order Summary'}
          </button>
          <button
            type="button"
            onClick={() => {
              setView('bag');
              closeBag();
            }}
            className="w-full min-h-[44px] rounded-full border border-[#e2bd72]/50 py-3 font-bold cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      ) : items.length === 0 ? (
        <div className="space-y-4 text-sm">
          <p className="opacity-80">Your bag is empty. Choose a fragrance to begin.</p>
          <Link
            href="/track"
            onClick={closeBag}
            className="block w-full min-h-[44px] rounded-full border border-[#e2bd72] text-center font-bold py-3"
          >
            Track an Existing Order
          </Link>
        </div>
      ) : view === 'checkout' ? (
        <form onSubmit={handleCheckout} className="space-y-2.5 text-sm" noValidate>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name *"
            autoComplete="name"
            className="w-full rounded-lg border border-[#c9a04e]/60 bg-[#0c0809] p-3 text-[#f3e7d3]"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address (for confirmation email)"
            autoComplete="email"
            className="w-full rounded-lg border border-[#c9a04e]/60 bg-[#0c0809] p-3 text-[#f3e7d3]"
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number *"
            inputMode="numeric"
            maxLength={10}
            autoComplete="tel"
            className="w-full rounded-lg border border-[#c9a04e]/60 bg-[#0c0809] p-3 text-[#f3e7d3]"
          />
          <textarea
            rows={2}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="House / Street / Landmark *"
            autoComplete="street-address"
            className="w-full rounded-lg border border-[#c9a04e]/60 bg-[#0c0809] p-3 text-[#f3e7d3]"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City *"
              autoComplete="address-level2"
              className="w-full rounded-lg border border-[#c9a04e]/60 bg-[#0c0809] p-3 text-[#f3e7d3]"
            />
            <input
              value={pinCode}
              onChange={(e) => setPinCode(e.target.value)}
              placeholder="6-digit PIN *"
              inputMode="numeric"
              maxLength={6}
              autoComplete="postal-code"
              className="w-full rounded-lg border border-[#c9a04e]/60 bg-[#0c0809] p-3 text-[#f3e7d3]"
            />
          </div>

          <div className="rounded-lg border border-[#c9a04e]/30 bg-[#0c0809] p-3 text-xs opacity-90 space-y-1">
            <p>
              Delivery Area: <b className="text-[#e2bd72]">Nagpur Only (PIN 440xxx / 441xxx)</b>
            </p>
            <p>
              Payment Method: <b className="text-[#e2bd72]">Cash on Delivery (COD)</b>
            </p>
          </div>

          {error && (
            <p role="alert" className="text-xs font-bold text-red-400">
              {error}
            </p>
          )}

          <div className="border-t border-[#c9a04e]/30 pt-3 space-y-1">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : formatINR(shipping)}</span>
            </div>
            <div className="flex justify-between font-bold text-base pt-1">
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[44px] rounded-full bg-[#6e1a1e] text-white font-bold py-3.5 cursor-pointer disabled:opacity-60"
          >
            {submitting ? 'Placing Order...' : 'Place Order'}
          </button>
          <button
            type="button"
            onClick={() => setView('bag')}
            className="w-full min-h-[44px] rounded-full border border-[#e2bd72] font-bold py-3 cursor-pointer"
          >
            Back to bag
          </button>
        </form>
      ) : (
        <div className="space-y-3 text-sm">
          <p className="rounded border border-[#c9a04e]/40 bg-[#8a5a44]/15 px-3 py-2 text-xs">
            {freeLeft > 0 ? (
              <>
                Add <b>{formatINR(freeLeft)}</b> more for FREE shipping.
              </>
            ) : (
              <span className="text-[#e2bd72] font-bold">You unlocked FREE shipping!</span>
            )}
          </p>

          {items.map((item) => {
            const product = resolveProduct(item.slug);
            if (!product) return null;
            const variant = product.sizes.find((s) => s.ml === item.ml);
            if (!variant) return null;

            return (
              <div
                key={`${item.slug}-${item.ml}`}
                className="flex items-center gap-3 border-b border-[#c9a04e]/30 py-3"
              >
                <img
                  src={product.image}
                  alt={getFullName(product)}
                  className="h-20 w-12 object-contain"
                />
                <div className="flex-1">
                  <p className="font-bold">{getFullName(product)}</p>
                  <p className="text-xs opacity-80">
                    {variant.ml} ml · {formatINR(variant.price)}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateQty(item.slug, item.ml, -1)}
                      aria-label="Remove one"
                      className="min-h-[36px] min-w-[36px] rounded-full border border-[#e2bd72] font-bold cursor-pointer"
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.slug, item.ml, 1)}
                      aria-label="Add one"
                      className="min-h-[36px] min-w-[36px] rounded-full border border-[#e2bd72] font-bold cursor-pointer"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.slug, item.ml)}
                      className="ml-auto text-xs opacity-75 hover:opacity-100 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <b>{formatINR(variant.price * item.quantity)}</b>
              </div>
            );
          })}

          <div className="border-t border-[#c9a04e]/30 pt-3 space-y-1">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : formatINR(shipping)}</span>
            </div>
            <div className="flex justify-between font-bold text-base pt-1">
              <span>Total</span>
              <span>{formatINR(total)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setView('checkout')}
            className="w-full min-h-[44px] rounded-full bg-[#6e1a1e] text-white font-bold py-3.5 cursor-pointer"
          >
            Proceed to Checkout
          </button>
          <button
            type="button"
            onClick={clearBag}
            className="w-full min-h-[44px] rounded-full border border-[#e2bd72]/50 text-xs font-bold py-2.5 cursor-pointer"
          >
            Clear Bag
          </button>
        </div>
      )}
    </dialog>
  );
}
