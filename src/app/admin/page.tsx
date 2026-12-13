'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { formatINR, getFullName, type Product } from '@/data/products';

interface AdminOrder {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  city: string;
  pinCode: string;
  status: 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  createdAt: string;
  items: { productName: string; ml: number; quantity: number; lineTotal: number }[];
}

interface VisitData {
  totalVisits: number;
  activeLast15Min: number;
}

const STATUS_FILTERS = ['all', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'] as const;

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [visits, setVisits] = useState<VisitData | null>(null);
  const [savingMsg, setSavingMsg] = useState('');
  const [statusFilter, setStatusFilter] = useState<(typeof STATUS_FILTERS)[number]>('all');
  const [search, setSearch] = useState('');

  const loadData = useCallback(async () => {
    setChecking(true);
    try {
      const res = await fetch('/api/admin/data');
      if (res.status === 401) {
        setAuthed(false);
        return;
      }
      const data = await res.json();
      setProducts(data.products || []);
      setOrders(data.orders || []);
      setVisits(data.visits || null);
      setAuthed(true);
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoginError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setLoginError(data.error || 'Invalid password');
      return;
    }
    setPassword('');
    await loadData();
  }

  async function handleLogout() {
    await fetch('/api/admin/login', { method: 'DELETE' });
    setAuthed(false);
  }

  async function updateOrderStatus(orderNumber: string, status: AdminOrder['status']) {
    await fetch('/api/admin/data', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'orderStatus', orderNumber, status }),
    });
    setSavingMsg(`Updated ${orderNumber} → ${status}`);
    await loadData();
  }

  async function updateVariant(slug: string, ml: number, price: number, stock: number) {
    await fetch('/api/admin/data', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'variant', slug, ml, price, stock }),
    });
    setSavingMsg(`Saved ${slug} (${ml} ml)`);
    await loadData();
  }

  const totalRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + o.total, 0),
    [orders]
  );

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      if (statusFilter !== 'all' && o.status !== statusFilter) return false;
      if (!q) return true;
      return (
        o.orderNumber.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerPhone.includes(q) ||
        o.city.toLowerCase().includes(q)
      );
    });
  }, [orders, statusFilter, search]);

  if (checking) {
    return <section className="calyvra-section">Loading admin...</section>;
  }

  if (!authed) {
    return (
      <section className="calyvra-section mx-auto max-w-md">
        <h1 className="text-4xl text-[#e2bd72]">Admin Login</h1>
        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            className="w-full rounded-lg border border-[#c9a04e]/60 bg-[#120c0d] p-3 text-sm text-[#f3e7d3]"
          />
          {loginError && <p className="text-xs font-bold text-red-400">{loginError}</p>}
          <button
            type="submit"
            className="min-h-[44px] w-full rounded-full bg-[#6e1a1e] py-3 text-sm font-bold text-white cursor-pointer"
          >
            Sign in
          </button>
        </form>
      </section>
    );
  }

  return (
    <section className="calyvra-section mx-auto max-w-6xl space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl text-[#e2bd72]">Orders Received &amp; Store Admin</h1>
          {savingMsg && <p className="mt-1 text-xs text-[#d9a441]">{savingMsg}</p>}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={loadData}
            className="min-h-[44px] rounded-full border border-[#e2bd72]/60 px-5 py-2 text-xs font-bold cursor-pointer"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="min-h-[44px] rounded-full border border-[#e2bd72] px-5 py-2 text-xs font-bold cursor-pointer"
          >
            Sign out
          </button>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#c9a04e]/40 bg-[#120c0d] p-5">
          <p className="text-xs opacity-70">Orders Received</p>
          <p className="mt-1 text-3xl font-bold text-[#e2bd72]">{orders.length}</p>
        </div>
        <div className="rounded-xl border border-[#c9a04e]/40 bg-[#120c0d] p-5">
          <p className="text-xs opacity-70">Order Value (Active)</p>
          <p className="mt-1 text-3xl font-bold text-[#e2bd72]">{formatINR(totalRevenue)}</p>
        </div>
        <div className="rounded-xl border border-[#c9a04e]/40 bg-[#120c0d] p-5">
          <p className="text-xs opacity-70">Total Visits</p>
          <p className="mt-1 text-3xl font-bold text-[#e2bd72]">{visits?.totalVisits ?? 0}</p>
        </div>
        <div className="rounded-xl border border-[#c9a04e]/40 bg-[#120c0d] p-5">
          <p className="text-xs opacity-70">Active (15 min)</p>
          <p className="mt-1 text-3xl font-bold text-[#e2bd72]">{visits?.activeLast15Min ?? 0}</p>
        </div>
      </div>

      {/* Orders Received Inbox */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl text-[#e2bd72]">Orders Received</h2>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order ID, name, phone, city..."
            className="w-full sm:w-72 rounded-full border border-[#c9a04e]/50 bg-[#120c0d] px-4 py-2 text-xs text-[#f3e7d3]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`min-h-[36px] rounded-full border px-4 py-1.5 text-xs font-bold capitalize cursor-pointer ${
                statusFilter === st
                  ? 'border-[#6e1a1e] bg-[#6e1a1e] text-white'
                  : 'border-[#c9a04e]/40 bg-[#120c0d] text-[#f3e7d3]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {filteredOrders.length === 0 ? (
          <p className="text-sm opacity-75">No matching orders found.</p>
        ) : (
          <div className="space-y-3">
            {filteredOrders.map((o) => (
              <div
                key={o.orderNumber}
                className="rounded-xl border border-[#c9a04e]/40 bg-[#120c0d] p-5 text-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/order-received/${encodeURIComponent(o.orderNumber)}`}
                      className="font-bold text-[#e2bd72] hover:underline"
                    >
                      {o.orderNumber}
                    </Link>
                    <span className="font-bold">{formatINR(o.total)}</span>
                    <span className="text-xs opacity-65">
                      {new Date(o.createdAt).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p>
                    <b>{o.customerName}</b> · {o.customerPhone}
                    {o.customerEmail ? ` · ${o.customerEmail}` : ''}
                  </p>
                  <p className="text-xs opacity-80">
                    {o.address}, {o.city} — {o.pinCode}
                  </p>
                  <p className="text-xs text-[#d9a441]">
                    {o.items
                      .map((it) => `${it.productName} (${it.ml} ml × ${it.quantity})`)
                      .join(' · ')}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    aria-label={`Status for ${o.orderNumber}`}
                    value={o.status}
                    onChange={(e) =>
                      updateOrderStatus(o.orderNumber, e.target.value as AdminOrder['status'])
                    }
                    className="min-h-[40px] rounded-lg border border-[#c9a04e]/60 bg-[#0c0809] px-3 py-2 text-xs font-bold"
                  >
                    <option value="confirmed">confirmed</option>
                    <option value="packed">packed</option>
                    <option value="shipped">shipped</option>
                    <option value="delivered">delivered</option>
                    <option value="cancelled">cancelled</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Inventory & Pricing */}
      <div className="space-y-4">
        <h2 className="text-2xl text-[#e2bd72]">Inventory &amp; Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((p) => (
            <div
              key={p.slug}
              className="rounded-xl border border-[#c9a04e]/40 bg-[#120c0d] p-5 space-y-3"
            >
              <h3 className="text-xl text-[#e2bd72]">{getFullName(p)}</h3>
              <div className="space-y-2">
                {p.sizes.map((s) => (
                  <VariantRow
                    key={s.ml}
                    ml={s.ml}
                    price={s.price}
                    stock={s.stock}
                    onSave={(price, stock) => updateVariant(p.slug, s.ml, price, stock)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VariantRow({
  ml,
  price,
  stock,
  onSave,
}: {
  ml: number;
  price: number;
  stock: number;
  onSave: (price: number, stock: number) => void;
}) {
  const [p, setP] = useState(price);
  const [st, setSt] = useState(stock);

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span className="w-12 font-bold">{ml} ml</span>
      <label className="flex items-center gap-1">
        ₹
        <input
          type="number"
          value={p}
          onChange={(e) => setP(Number(e.target.value))}
          className="w-20 rounded border border-[#c9a04e]/50 bg-[#0c0809] px-2 py-1"
        />
      </label>
      <label className="flex items-center gap-1">
        Stock
        <input
          type="number"
          value={st}
          onChange={(e) => setSt(Number(e.target.value))}
          className="w-16 rounded border border-[#c9a04e]/50 bg-[#0c0809] px-2 py-1"
        />
      </label>
      <button
        type="button"
        onClick={() => onSave(p, st)}
        className="ml-auto rounded-full border border-[#e2bd72] px-3 py-1 font-bold cursor-pointer"
      >
        Save
      </button>
    </div>
  );
}
