import fs from 'node:fs';
import path from 'node:path';
import { createClient, type Client } from '@libsql/client';
import { PRODUCTS } from '@/data/products';

let clientInstance: Client | null = null;
let initPromise: Promise<void> | null = null;

function getClient(): Client {
  if (clientInstance) return clientInstance;

  let url = process.env.DATABASE_URL?.trim();
  if (!url) {
    const isServerless =
      Boolean(process.env.VERCEL || process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME) ||
      process.cwd().startsWith('/var/task');
    url = isServerless ? 'file:/tmp/calyvra.db' : 'file:.data/calyvra.db';
  }

  if (url.startsWith('file:')) {
    const filePath = url.slice(5);
    const resolved = path.isAbsolute(filePath)
      ? filePath
      : path.resolve(process.cwd(), filePath);
    const dir = path.dirname(resolved);
    try {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      url = `file:${resolved}`;
    } catch {
      url = 'file:/tmp/calyvra.db';
      try {
        if (!fs.existsSync('/tmp')) fs.mkdirSync('/tmp', { recursive: true });
      } catch {
        url = ':memory:';
      }
    }
  }

  clientInstance = createClient({
    url,
    authToken: process.env.DATABASE_AUTH_TOKEN?.trim() || undefined,
  });
  return clientInstance;
}

async function ensureInitialized(db: Client): Promise<void> {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    await db.executeMultiple(`
      PRAGMA foreign_keys = ON;

      create table if not exists products (
        slug text primary key,
        name_first text not null,
        name_second text not null,
        card_title text not null,
        tagline text not null,
        description text not null,
        story text not null,
        top_notes text not null,
        heart_notes text not null,
        base_notes text not null,
        image_url text not null,
        active integer not null default 1,
        created_at text not null default (datetime('now'))
      );

      create table if not exists variants (
        id integer primary key autoincrement,
        product_slug text not null references products(slug) on delete cascade,
        ml integer not null check (ml in (10, 20, 60)),
        price_inr integer not null check (price_inr > 0),
        stock integer not null default 0 check (stock >= 0),
        unique (product_slug, ml)
      );

      create table if not exists orders (
        id integer primary key autoincrement,
        order_number text unique not null,
        customer_name text not null,
        customer_email text,
        customer_phone text not null,
        address text not null,
        city text not null,
        pin_code text not null,
        payment_method text not null default 'COD',
        status text not null default 'confirmed' check (status in ('confirmed', 'packed', 'shipped', 'delivered', 'cancelled')),
        subtotal_inr integer not null check (subtotal_inr >= 0),
        shipping_inr integer not null check (shipping_inr >= 0),
        total_inr integer not null check (total_inr >= 0),
        created_at text not null default (datetime('now'))
      );

      create table if not exists order_items (
        id integer primary key autoincrement,
        order_number text not null references orders(order_number) on delete cascade,
        product_slug text not null,
        product_name text not null,
        ml integer not null,
        unit_price_inr integer not null,
        quantity integer not null check (quantity > 0),
        line_total_inr integer not null
      );

      create table if not exists visits (
        id integer primary key autoincrement,
        session_id text not null,
        path text not null,
        created_at text not null default (datetime('now'))
      );
    `);

    const countRes = await db.execute('SELECT COUNT(*) as cnt FROM products');
    const count = Number(countRes.rows[0]?.cnt ?? 0);
    if (count === 0) {
      for (const p of PRODUCTS) {
        await db.execute({
          sql: `INSERT INTO products (slug, name_first, name_second, card_title, tagline, description, story, top_notes, heart_notes, base_notes, image_url)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          args: [
            p.slug,
            p.name[0],
            p.name[1],
            p.cardTitle,
            p.tagline,
            p.description,
            p.story,
            JSON.stringify(p.topNotes),
            JSON.stringify(p.heartNotes),
            JSON.stringify(p.baseNotes),
            p.image,
          ],
        });

        for (const v of p.sizes) {
          await db.execute({
            sql: `INSERT INTO variants (product_slug, ml, price_inr, stock) VALUES (?, ?, ?, ?)`,
            args: [p.slug, v.ml, v.price, v.stock],
          });
        }
      }
    }
  })();

  return initPromise;
}

export async function getDb(): Promise<Client> {
  const db = getClient();
  await ensureInitialized(db);
  return db;
}
