import { NextRequest, NextResponse } from 'next/server';
import { isValidOrderNumber } from '@/lib/sanitize';
import { getOrderByNumber } from '@/lib/store';

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ orderNumber: string }> }
) {
  const { orderNumber } = await context.params;
  const normalized = orderNumber.trim().toUpperCase();
  if (!isValidOrderNumber(normalized)) {
    return NextResponse.json({ error: 'Invalid order number format.' }, { status: 400 });
  }

  const order = await getOrderByNumber(normalized);
  if (!order) {
    return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
  }
  return NextResponse.json({
    order: {
      orderNumber: order.orderNumber,
      status: order.status,
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      paymentMethod: order.paymentMethod,
      items: order.items,
      createdAt: order.createdAt,
      city: order.city,
      pinCode: order.pinCode,
    },
  });
}
