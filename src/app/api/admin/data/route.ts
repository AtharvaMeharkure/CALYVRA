import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { isValidOrderNumber, isValidOrderStatus, isValidSlug } from '@/lib/sanitize';
import {
  getCatalogProducts,
  getVisitSummary,
  listOrders,
  updateOrderStatus,
  updateVariantStockAndPrice,
} from '@/lib/store';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const [products, orders, visits] = await Promise.all([
    getCatalogProducts(),
    listOrders(),
    getVisitSummary(),
  ]);
  return NextResponse.json({ products, orders, visits });
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    if (body.type === 'orderStatus') {
      const orderNumber = String(body.orderNumber || '').trim().toUpperCase();
      const status = String(body.status || '').trim();
      if (!isValidOrderNumber(orderNumber) || !isValidOrderStatus(status)) {
        return NextResponse.json({ error: 'Invalid order number or status' }, { status: 400 });
      }
      const ok = await updateOrderStatus(orderNumber, status);
      return NextResponse.json({ ok });
    }
    if (body.type === 'variant') {
      const slug = String(body.slug || '').trim();
      const ml = Number(body.ml);
      const price = Number(body.price);
      const stock = Number(body.stock);
      if (
        !isValidSlug(slug) ||
        (ml !== 10 && ml !== 20 && ml !== 60) ||
        !Number.isFinite(price) ||
        price < 1 ||
        price > 100000 ||
        !Number.isFinite(stock) ||
        stock < 0 ||
        stock > 100000
      ) {
        return NextResponse.json({ error: 'Invalid variant parameters' }, { status: 400 });
      }
      const ok = await updateVariantStockAndPrice(slug, ml, price, stock);
      return NextResponse.json({ ok });
    }
    return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}
