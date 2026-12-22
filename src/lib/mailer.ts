import nodemailer from 'nodemailer';
import { formatINR } from '@/data/products';
import type { OrderRecord } from './store';

function escapeHtml(str: string): string {
  return str.replace(/[&<>"']/g, (ch) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch] || ch)
  );
}

function getTransporter() {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, '');
  if (!user || !pass) return null;

  const host = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || 465);

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    auth: { user, pass },
  });
}

function buildItemsRows(order: OrderRecord): string {
  return order.items
    .map(
      (item) =>
        `<tr>
          <td style="padding:8px 0;border-bottom:1px solid #33261a;">${escapeHtml(item.productName)} (${item.ml} ml × ${item.quantity})</td>
          <td style="padding:8px 0;border-bottom:1px solid #33261a;text-align:right;">${formatINR(item.lineTotal)}</td>
        </tr>`
    )
    .join('');
}

export interface EmailResult {
  ownerSent: boolean;
  customerSent: boolean;
  reason?: string;
}

export async function sendOrderEmails(order: OrderRecord): Promise<EmailResult> {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn('[CALYVRA mailer] Skipped: SMTP_USER or SMTP_PASS is missing in .env.local');
    return { ownerSent: false, customerSent: false, reason: 'SMTP credentials not configured' };
  }

  const fromEmail = process.env.SMTP_USER!.trim();
  const ownerEmail =
    process.env.ORDER_NOTIFY_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() ||
    'calvyrastore@gmail.com';
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'http://localhost:3000';
  const trackUrl = `${siteUrl}/track?order=${encodeURIComponent(order.orderNumber)}`;

  // 1. Owner notification email
  const ownerHtml = `
    <div style="font-family:Georgia,serif;background:#0c0809;color:#f3e7d3;padding:24px;border:1px solid #c9a04e;max-width:600px;">
      <h2 style="color:#e2bd72;margin:0 0 12px;">New Order Received: ${escapeHtml(order.orderNumber)}</h2>
      <p style="margin:0 0 16px;">A new Cash on Delivery order has been placed in Nagpur.</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        ${buildItemsRows(order)}
        <tr><td style="padding:8px 0;">Subtotal</td><td style="text-align:right;">${formatINR(order.subtotal)}</td></tr>
        <tr><td style="padding:4px 0;">Shipping</td><td style="text-align:right;">${order.shipping === 0 ? 'FREE' : formatINR(order.shipping)}</td></tr>
        <tr><td style="padding:8px 0;font-weight:bold;color:#e2bd72;">Total (COD)</td><td style="text-align:right;font-weight:bold;color:#e2bd72;">${formatINR(order.total)}</td></tr>
      </table>
      <hr style="border:0;border-top:1px solid #33261a;margin:16px 0;" />
      <p style="margin:4px 0;"><strong>Customer:</strong> ${escapeHtml(order.customerName)}</p>
      <p style="margin:4px 0;"><strong>Mobile:</strong> ${escapeHtml(order.customerPhone)}</p>
      ${order.customerEmail ? `<p style="margin:4px 0;"><strong>Email:</strong> ${escapeHtml(order.customerEmail)}</p>` : ''}
      <p style="margin:4px 0;"><strong>Address:</strong> ${escapeHtml(order.address)}, ${escapeHtml(order.city)} - ${escapeHtml(order.pinCode)}</p>
    </div>
  `;

  let ownerSent = false;
  let customerSent = false;

  const ownerText = [
    `Order Number: ${order.orderNumber}`,
    `Name: ${order.customerName}`,
    `Phone: ${order.customerPhone}`,
    `Email: ${order.customerEmail || 'Not provided'}`,
    `Address: ${order.address}`,
    `City: ${order.city}`,
    `PIN Code: ${order.pinCode}`,
    `Payment: Cash on Delivery`,
    '',
    'Items:',
    ...order.items.map(
      (i) => `- ${i.productName} (${i.ml} ml x ${i.quantity}): ${formatINR(i.lineTotal)}`
    ),
    '',
    `Subtotal: ${formatINR(order.subtotal)}`,
    `Shipping: ${order.shipping === 0 ? 'FREE' : formatINR(order.shipping)}`,
    `Total: ${formatINR(order.total)}`,
  ].join('\n');

  await transporter.sendMail({
    from: `"CALYVRA Orders" <${fromEmail}>`,
    to: ownerEmail,
    replyTo: order.customerEmail || undefined,
    subject: order.customerName,
    text: ownerText,
    html: ownerHtml,
  });
  ownerSent = true;

  // 2. Automated confirmation email to customer (if email provided)
  if (order.customerEmail) {
    const customerHtml = `
      <div style="font-family:Georgia,serif;background:#0c0809;color:#f3e7d3;padding:24px;border:1px solid #c9a04e;max-width:600px;">
        <h2 style="color:#e2bd72;margin:0 0 8px;">Thank you, ${escapeHtml(order.customerName)}!</h2>
        <p style="margin:0 0 16px;">Your CALYVRA order <strong>${escapeHtml(order.orderNumber)}</strong> has been successfully placed.</p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${buildItemsRows(order)}
          <tr><td style="padding:8px 0;">Subtotal</td><td style="text-align:right;">${formatINR(order.subtotal)}</td></tr>
          <tr><td style="padding:4px 0;">Shipping</td><td style="text-align:right;">${order.shipping === 0 ? 'FREE' : formatINR(order.shipping)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:bold;color:#e2bd72;">Total Payable on Delivery</td><td style="text-align:right;font-weight:bold;color:#e2bd72;">${formatINR(order.total)}</td></tr>
        </table>
        <p style="margin:16px 0 8px;">Delivery to: ${escapeHtml(order.address)}, ${escapeHtml(order.city)} - ${escapeHtml(order.pinCode)}</p>
        <p style="margin:16px 0 0;">
          <a href="${trackUrl}" style="display:inline-block;background:#6e1a1e;color:#fff;padding:10px 20px;border-radius:99px;text-decoration:none;font-weight:bold;">Track Your Order</a>
        </p>
      </div>
    `;

    await transporter.sendMail({
      from: `"CALYVRA — Maison de Parfum" <${fromEmail}>`,
      to: order.customerEmail,
      subject: `Order Confirmed — CALYVRA ${order.orderNumber}`,
      html: customerHtml,
    });
    customerSent = true;
  }

  return { ownerSent, customerSent };
}
