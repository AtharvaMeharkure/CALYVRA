import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit } from '@/lib/auth';
import { sendOrderEmails } from '@/lib/mailer';
import { isNagpurDelivery, isValidSlug, sanitizeText } from '@/lib/sanitize';
import { createServerOrder } from '@/lib/store';

export async function POST(req: NextRequest) {
  const clientKey = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (!checkRateLimit(`order:${clientKey}`, 15, 60_000)) {
    return NextResponse.json({ error: 'Too many requests. Please wait a minute.' }, { status: 429 });
  }

  try {
    const body = await req.json();
    const customerName = sanitizeText(body.customerName, {
      maxLength: 100,
      fieldName: 'full name',
    });
    const customerEmail = sanitizeText(body.customerEmail, {
      maxLength: 120,
      fieldName: 'email',
    });
    const customerPhone = String(body.customerPhone ?? '').trim();
    const address = sanitizeText(body.address, {
      maxLength: 250,
      fieldName: 'address',
    });
    const city = sanitizeText(body.city, {
      maxLength: 80,
      fieldName: 'city',
    });
    const pinCode = String(body.pinCode ?? '').trim();
    const items = Array.isArray(body.items) ? body.items : [];

    if (!customerName || customerName.length < 2) {
      return NextResponse.json({ error: 'Full name is required.' }, { status: 400 });
    }
    if (customerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
    }
    if (!/^\d{10}$/.test(customerPhone)) {
      return NextResponse.json({ error: 'Enter a valid 10-digit mobile number.' }, { status: 400 });
    }
    if (!address || !city) {
      return NextResponse.json({ error: 'Complete delivery address and city are required.' }, { status: 400 });
    }
    if (!/^\d{6}$/.test(pinCode)) {
      return NextResponse.json({ error: 'Enter a valid 6-digit PIN code.' }, { status: 400 });
    }
    if (!isNagpurDelivery(city, pinCode)) {
      return NextResponse.json(
        {
          error:
            'Sorry, we are not available here — currently we deliver only in Nagpur (PIN 440xxx / 441xxx).',
        },
        { status: 400 }
      );
    }
    if (items.length === 0 || items.length > 20) {
      return NextResponse.json({ error: 'Invalid bag items.' }, { status: 400 });
    }

    const sanitizedItems = items.map((item: any) => {
      const slug = String(item?.slug ?? '').trim();
      if (!isValidSlug(slug)) {
        throw new Error('Invalid product identifier.');
      }
      return {
        slug,
        ml: Number(item?.ml),
        quantity: Number(item?.quantity),
      };
    });

    const order = await createServerOrder({
      customerName,
      customerEmail,
      customerPhone,
      address,
      city,
      pinCode,
      items: sanitizedItems,
    });

    const emailStatus = await sendOrderEmails(order).catch((err) => {
      const reason = err instanceof Error ? err.message : 'SMTP send error';
      console.error('[CALYVRA mailer] Failed to send order emails:', reason);
      return { ownerSent: false, customerSent: false, reason };
    });

    const webhookUrl = process.env.ORDER_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(order),
      }).catch(() => {});
    }

    return NextResponse.json({ order, emailStatus }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to place order.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
