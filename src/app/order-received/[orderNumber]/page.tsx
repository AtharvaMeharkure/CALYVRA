import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { OrderReceiptActions } from '@/components/OrderReceiptActions';
import { formatINR } from '@/data/products';
import { isValidOrderNumber } from '@/lib/sanitize';
import { getOrderByNumber } from '@/lib/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Order Received',
  description: 'Your CALYVRA order has been received.',
};

export default async function OrderReceivedPage({
  params,
  searchParams,
}: {
  params: Promise<{ orderNumber: string }>;
  searchParams: Promise<{ mail?: string; mailReason?: string }>;
}) {
  const { orderNumber } = await params;
  const { mail, mailReason } = await searchParams;
  const normalized = orderNumber.trim().toUpperCase();
  if (!isValidOrderNumber(normalized)) notFound();

  const order = await getOrderByNumber(normalized);
  if (!order) notFound();

  return (
    <section className="calyvra-section mx-auto max-w-3xl">
      <div className="rounded-2xl border border-[#c9a04e]/50 bg-[#120c0d]/95 p-6 sm:p-10 space-y-6 shadow-2xl">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#c9a04e]/30 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#d9a441]">
              Order Received
            </p>
            <h1 className="mt-2 text-3xl sm:text-5xl text-[#e2bd72]">
              Thank you, {order.customerName}
            </h1>
            <p className="mt-2 text-sm opacity-80">
              We have received your order and will prepare it for dispatch.
            </p>
          </div>
          <span className="rounded-full border border-[#c9a04e] bg-[#4a1518]/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#e2bd72]">
            {order.status}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-xs opacity-65">Order Number</p>
            <p className="mt-1 font-bold text-[#e2bd72]">{order.orderNumber}</p>
          </div>
          <div>
            <p className="text-xs opacity-65">Date</p>
            <p className="mt-1">
              {new Date(order.createdAt).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </p>
          </div>
          <div>
            <p className="text-xs opacity-65">Destination</p>
            <p className="mt-1">
              {order.city} — {order.pinCode}
            </p>
          </div>
          <div>
            <p className="text-xs opacity-65">Payment</p>
            <p className="mt-1 font-bold">Cash on Delivery</p>
          </div>
        </div>

        <div className="border-t border-[#c9a04e]/30 pt-5 space-y-3 text-sm">
          <h2 className="text-lg text-[#e2bd72]">Items Ordered</h2>
          {order.items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between border-b border-[#c9a04e]/15 pb-2.5"
            >
              <div>
                <p className="font-bold">{item.productName}</p>
                <p className="text-xs opacity-75">
                  {item.ml} ml × {item.quantity} ({formatINR(item.unitPrice)} each)
                </p>
              </div>
              <b>{formatINR(item.lineTotal)}</b>
            </div>
          ))}
        </div>

        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between opacity-85">
            <span>Subtotal</span>
            <span>{formatINR(order.subtotal)}</span>
          </div>
          <div className="flex justify-between opacity-85">
            <span>Shipping</span>
            <span>{order.shipping === 0 ? 'FREE' : formatINR(order.shipping)}</span>
          </div>
          <div className="flex justify-between border-t border-[#c9a04e]/30 pt-2.5 text-lg font-bold text-[#e2bd72]">
            <span>Total Payable on Delivery</span>
            <span>{formatINR(order.total)}</span>
          </div>
        </div>

        <div className="rounded-lg border border-[#c9a04e]/30 bg-[#0c0809]/70 px-4 py-2.5 text-xs">
          {mail === '1' ? (
            <span className="text-[#e2bd72]">
              Automated order email sent to store{order.customerEmail ? ` and ${order.customerEmail}` : ''}.
            </span>
          ) : mail === '0' ? (
            <span className="opacity-80">
              Order saved! Automated email was not sent ({mailReason || 'check SMTP_USER / SMTP_PASS in server environment variables'}). You can still click <b>Send via Email</b> below.
            </span>
          ) : (
            <span className="opacity-80">
              Use the buttons below to send, copy, or print your receipt.
            </span>
          )}
        </div>

        <OrderReceiptActions
          orderNumber={order.orderNumber}
          customerName={order.customerName}
          customerPhone={order.customerPhone}
          city={order.city}
          pinCode={order.pinCode}
          subtotal={order.subtotal}
          shipping={order.shipping}
          total={order.total}
          supportEmail={process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'care@calyvra.in'}
          whatsappNumber={process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}
          items={order.items}
        />
      </div>
    </section>
  );
}
