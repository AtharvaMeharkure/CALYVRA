import { PRODUCTS, SHIPPING_CONFIG, getFullName, type Product, type ProductSize } from '@/data/products';
import { getDb } from './db';

export type OrderStatus = 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItemRecord {
  productSlug: string;
  productName: string;
  ml: 10 | 20 | 60;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface OrderRecord {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  city: string;
  pinCode: string;
  paymentMethod: 'COD';
  status: OrderStatus;
  subtotal: number;
  shipping: number;
  total: number;
  items: OrderItemRecord[];
  createdAt: string;
}

export interface VisitRecord {
  sessionId: string;
  path: string;
  createdAt: string;
}

export async function getCatalogProducts(): Promise<Product[]> {
  try {
    const db = await getDb();
    const prodRes = await db.execute(
      'SELECT * FROM products WHERE active = 1 ORDER BY rowid ASC'
    );
    const varRes = await db.execute(
      'SELECT * FROM variants ORDER BY ml ASC'
    );

    const variantsBySlug = new Map<string, ProductSize[]>();
    for (const row of varRes.rows) {
      const slug = String(row.product_slug);
      const list = variantsBySlug.get(slug) || [];
      list.push({
        ml: Number(row.ml) as 10 | 20 | 60,
        price: Number(row.price_inr),
        stock: Number(row.stock),
      });
      variantsBySlug.set(slug, list);
    }

    if (prodRes.rows.length > 0) {
      return prodRes.rows.map((row) => {
        const slug = String(row.slug);
        return {
          slug,
          name: [String(row.name_first), String(row.name_second)],
          cardTitle: String(row.card_title),
          tagline: String(row.tagline),
          description: String(row.description),
          story: String(row.story),
          topNotes: JSON.parse(String(row.top_notes || '[]')),
          heartNotes: JSON.parse(String(row.heart_notes || '[]')),
          baseNotes: JSON.parse(String(row.base_notes || '[]')),
          image: String(row.image_url),
          photo: String(row.image_url),
          sizes: variantsBySlug.get(slug) || [],
        };
      });
    }
  } catch {
    // Fallback to static catalog if DB is unavailable during static prerender
  }
  return PRODUCTS;
}

export interface CreateOrderInput {
  customerName: string;
  customerEmail?: string;
  customerPhone: string;
  address: string;
  city: string;
  pinCode: string;
  items: { slug: string; ml: number; quantity: number }[];
}

export async function createServerOrder(input: CreateOrderInput): Promise<OrderRecord> {
  const db = await getDb();
  const catalog = await getCatalogProducts();

  const resolvedItems: OrderItemRecord[] = [];
  for (const reqItem of input.items) {
    const product = catalog.find((p) => p.slug === reqItem.slug);
    if (!product) throw new Error(`Unknown product: ${reqItem.slug}`);
    const variant = product.sizes.find((s) => s.ml === reqItem.ml);
    if (!variant) throw new Error(`Invalid size ${reqItem.ml} ml for ${getFullName(product)}`);
    if (!Number.isInteger(reqItem.quantity) || reqItem.quantity < 1 || reqItem.quantity > 20) {
      throw new Error('Invalid item quantity.');
    }
    if (variant.stock < reqItem.quantity) {
      throw new Error(`Insufficient stock for ${getFullName(product)} (${variant.ml} ml).`);
    }

    const lineTotal = variant.price * reqItem.quantity;
    resolvedItems.push({
      productSlug: product.slug,
      productName: getFullName(product),
      ml: variant.ml,
      unitPrice: variant.price,
      quantity: reqItem.quantity,
      lineTotal,
    });
  }

  if (resolvedItems.length === 0) {
    throw new Error('Your bag is empty.');
  }

  const subtotal = resolvedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = subtotal >= SHIPPING_CONFIG.freeAbove ? 0 : SHIPPING_CONFIG.fee;
  const total = subtotal + shipping;

  const now = new Date();
  const ymd =
    now.getFullYear().toString() +
    String(now.getMonth() + 1).padStart(2, '0') +
    String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  const orderNumber = `CAL-${ymd}-${rand}`;
  const createdAt = now.toISOString();

  await db.execute({
    sql: `INSERT INTO orders (order_number, customer_name, customer_email, customer_phone, address, city, pin_code, payment_method, status, subtotal_inr, shipping_inr, total_inr, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, 'COD', 'confirmed', ?, ?, ?, ?)`,
    args: [
      orderNumber,
      input.customerName.trim(),
      (input.customerEmail || '').trim() || null,
      input.customerPhone.trim(),
      input.address.trim(),
      input.city.trim(),
      input.pinCode.trim(),
      subtotal,
      shipping,
      total,
      createdAt,
    ],
  });

  for (const item of resolvedItems) {
    await db.execute({
      sql: `INSERT INTO order_items (order_number, product_slug, product_name, ml, unit_price_inr, quantity, line_total_inr)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
      args: [
        orderNumber,
        item.productSlug,
        item.productName,
        item.ml,
        item.unitPrice,
        item.quantity,
        item.lineTotal,
      ],
    });

    await db.execute({
      sql: `UPDATE variants SET stock = MAX(0, stock - ?) WHERE product_slug = ? AND ml = ?`,
      args: [item.quantity, item.productSlug, item.ml],
    });
  }

  return {
    orderNumber,
    customerName: input.customerName.trim(),
    customerEmail: (input.customerEmail || '').trim(),
    customerPhone: input.customerPhone.trim(),
    address: input.address.trim(),
    city: input.city.trim(),
    pinCode: input.pinCode.trim(),
    paymentMethod: 'COD',
    status: 'confirmed',
    subtotal,
    shipping,
    total,
    items: resolvedItems,
    createdAt,
  };
}

export async function getOrderByNumber(orderNumber: string): Promise<OrderRecord | null> {
  const db = await getDb();
  const normalized = orderNumber.trim().toUpperCase();

  const orderRes = await db.execute({
    sql: 'SELECT * FROM orders WHERE order_number = ?',
    args: [normalized],
  });
  const row = orderRes.rows[0];
  if (!row) return null;

  const itemsRes = await db.execute({
    sql: 'SELECT * FROM order_items WHERE order_number = ?',
    args: [normalized],
  });

  return {
    orderNumber: String(row.order_number),
    customerName: String(row.customer_name),
    customerEmail: row.customer_email ? String(row.customer_email) : '',
    customerPhone: String(row.customer_phone),
    address: String(row.address),
    city: String(row.city),
    pinCode: String(row.pin_code),
    paymentMethod: 'COD',
    status: String(row.status) as OrderStatus,
    subtotal: Number(row.subtotal_inr),
    shipping: Number(row.shipping_inr),
    total: Number(row.total_inr),
    createdAt: String(row.created_at),
    items: itemsRes.rows.map((it) => ({
      productSlug: String(it.product_slug),
      productName: String(it.product_name),
      ml: Number(it.ml) as 10 | 20 | 60,
      unitPrice: Number(it.unit_price_inr),
      quantity: Number(it.quantity),
      lineTotal: Number(it.line_total_inr),
    })),
  };
}

export async function listOrders(): Promise<OrderRecord[]> {
  const db = await getDb();
  const ordersRes = await db.execute(
    'SELECT * FROM orders ORDER BY id DESC LIMIT 100'
  );
  const itemsRes = await db.execute(
    'SELECT * FROM order_items ORDER BY id ASC'
  );

  const itemsByOrder = new Map<string, OrderItemRecord[]>();
  for (const it of itemsRes.rows) {
    const num = String(it.order_number);
    const list = itemsByOrder.get(num) || [];
    list.push({
      productSlug: String(it.product_slug),
      productName: String(it.product_name),
      ml: Number(it.ml) as 10 | 20 | 60,
      unitPrice: Number(it.unit_price_inr),
      quantity: Number(it.quantity),
      lineTotal: Number(it.line_total_inr),
    });
    itemsByOrder.set(num, list);
  }

  return ordersRes.rows.map((row) => {
    const num = String(row.order_number);
    return {
      orderNumber: num,
      customerName: String(row.customer_name),
      customerEmail: row.customer_email ? String(row.customer_email) : '',
      customerPhone: String(row.customer_phone),
      address: String(row.address),
      city: String(row.city),
      pinCode: String(row.pin_code),
      paymentMethod: 'COD',
      status: String(row.status) as OrderStatus,
      subtotal: Number(row.subtotal_inr),
      shipping: Number(row.shipping_inr),
      total: Number(row.total_inr),
      createdAt: String(row.created_at),
      items: itemsByOrder.get(num) || [],
    };
  });
}

export async function updateOrderStatus(
  orderNumber: string,
  status: OrderStatus
): Promise<boolean> {
  const db = await getDb();
  const res = await db.execute({
    sql: 'UPDATE orders SET status = ? WHERE order_number = ?',
    args: [status, orderNumber],
  });
  return res.rowsAffected > 0;
}

export async function updateVariantStockAndPrice(
  slug: string,
  ml: 10 | 20 | 60,
  price: number,
  stock: number
): Promise<boolean> {
  const db = await getDb();
  const res = await db.execute({
    sql: 'UPDATE variants SET price_inr = ?, stock = ? WHERE product_slug = ? AND ml = ?',
    args: [Math.max(1, Math.round(price)), Math.max(0, Math.round(stock)), slug, ml],
  });
  return res.rowsAffected > 0;
}

export async function recordVisit(sessionId: string, visitPath: string): Promise<void> {
  const db = await getDb();
  await db.execute({
    sql: 'INSERT INTO visits (session_id, path, created_at) VALUES (?, ?, ?)',
    args: [sessionId.slice(0, 64), visitPath.slice(0, 128), new Date().toISOString()],
  });
}

export async function getVisitSummary(): Promise<{
  totalVisits: number;
  activeLast15Min: number;
  recent: VisitRecord[];
}> {
  const db = await getDb();
  const totalRes = await db.execute('SELECT COUNT(*) as cnt FROM visits');
  const totalVisits = Number(totalRes.rows[0]?.cnt ?? 0);

  const cutoff = new Date(Date.now() - 15 * 60 * 1000).toISOString();
  const activeRes = await db.execute({
    sql: 'SELECT COUNT(DISTINCT session_id) as cnt FROM visits WHERE created_at >= ?',
    args: [cutoff],
  });
  const activeLast15Min = Number(activeRes.rows[0]?.cnt ?? 0);

  const recentRes = await db.execute(
    'SELECT session_id, path, created_at FROM visits ORDER BY id DESC LIMIT 20'
  );

  return {
    totalVisits,
    activeLast15Min,
    recent: recentRes.rows.map((r) => ({
      sessionId: String(r.session_id),
      path: String(r.path),
      createdAt: String(r.created_at),
    })),
  };
}
