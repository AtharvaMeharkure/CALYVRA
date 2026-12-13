'use client';

import Link from 'next/link';
import { useState } from 'react';
import { formatINR, getFullName, type Product } from '@/data/products';
import { useBag } from './BagContext';

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useBag();
  const [sizeIdx, setSizeIdx] = useState(1);
  const selected = product.sizes[sizeIdx] || product.sizes[0];

  return (
    <section className="calyvra-section mx-auto max-w-5xl">
      <Link
        href="/"
        className="inline-flex min-h-[44px] items-center text-xs font-bold text-[#e2bd72] hover:underline"
      >
        ← Back to all fragrances
      </Link>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="flex aspect-[3/4] items-center justify-center rounded-xl border border-[#c9a04e]/30 bg-[#120c0d]/80 p-8">
          <img
            src={product.image}
            alt={getFullName(product)}
            className="h-full max-h-[420px] w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.6)]"
          />
        </div>

        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.25em] text-[#d9a441]">
            {product.cardTitle}
          </p>
          <h1 className="text-4xl sm:text-6xl text-[#e2bd72] italic">
            {getFullName(product)}
          </h1>
          <p className="serif text-2xl italic">{product.tagline}</p>
          <p className="text-sm leading-relaxed opacity-90">{product.story}</p>

          <div className="grid grid-cols-3 gap-4 border-y border-[#c9a04e]/30 py-4 text-sm">
            <div>
              <h2 className="text-xs uppercase tracking-wider text-[#d9a441]">Top</h2>
              <p className="mt-1">{product.topNotes.join(', ')}</p>
            </div>
            <div>
              <h2 className="text-xs uppercase tracking-wider text-[#d9a441]">Heart</h2>
              <p className="mt-1">{product.heartNotes.join(', ')}</p>
            </div>
            <div>
              <h2 className="text-xs uppercase tracking-wider text-[#d9a441]">Base</h2>
              <p className="mt-1">{product.baseNotes.join(', ')}</p>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs uppercase tracking-wider opacity-75">Select Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((variant, i) => {
                const active = i === sizeIdx;
                return (
                  <button
                    key={variant.ml}
                    type="button"
                    disabled={variant.stock <= 0}
                    onClick={() => setSizeIdx(i)}
                    className={`min-h-[44px] rounded-lg border px-4 py-2 text-sm font-bold cursor-pointer disabled:opacity-40 ${
                      active
                        ? 'border-[#6e1a1e] bg-[#6e1a1e] text-white'
                        : 'border-[#e2bd72] bg-[#0c0809cc] text-[#f3e7d3]'
                    }`}
                  >
                    {variant.ml} ml · {variant.stock <= 0 ? 'Sold out' : formatINR(variant.price)}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            disabled={!selected || selected.stock <= 0}
            onClick={() => addItem(product.slug, selected.ml, 1)}
            className="min-h-[44px] w-full sm:w-auto rounded-full bg-[#6e1a1e] px-8 py-3.5 text-sm font-bold text-white cursor-pointer disabled:opacity-50"
          >
            Add to Bag — {formatINR(selected.price)}
          </button>
        </div>
      </div>
    </section>
  );
}
