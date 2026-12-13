'use client';

import Link from 'next/link';
import { type RefObject } from 'react';
import { formatINR, type Product } from '@/data/products';

interface ProductStoryProps {
  product: Product;
  selectedSizeIndex: number;
  s1Ref: RefObject<HTMLDivElement | null>;
  onSelectSize: (index: number) => void;
  onAddToBag: () => void;
}

export function ProductStory({
  product,
  selectedSizeIndex,
  s1Ref,
  onSelectSize,
  onAddToBag,
}: ProductStoryProps) {
  return (
    <section id="product" className="calyvra-section">
      <h2 className="text-[clamp(3.2rem,11vw,10rem)] leading-[0.95] text-[#e2bd72]">
        {product.name[0]}
        <i className="block text-right font-extrabold text-[#d9a441]">{product.name[1]}</i>
      </h2>

      <div ref={s1Ref} className="calyvra-slot" id="s1" />

      <div className="calyvra-story absolute bottom-[8svh] left-[5vw] max-w-[20em]">
        <p className="serif mb-3 text-[1.75rem] italic">{product.tagline}</p>
        <p>{product.description}</p>
        <p className="mt-3.5 text-sm opacity-85">Our semi-premium range</p>

        <div id="sizes" className="mt-2 flex flex-wrap gap-2">
          {product.sizes.map((variant, i) => {
            const active = i === selectedSizeIndex;
            const outOfStock = variant.stock <= 0;
            return (
              <button
                key={variant.ml}
                type="button"
                disabled={outOfStock}
                onClick={() => onSelectSize(i)}
                aria-pressed={active}
                className={`min-h-[44px] rounded-lg border px-3.5 py-2 text-sm font-bold transition-colors cursor-pointer disabled:opacity-40 ${
                  active
                    ? 'border-[#6e1a1e] bg-[#6e1a1e] text-white'
                    : 'border-[#e2bd72] bg-[#0c0809cc] text-[#f3e7d3]'
                }`}
              >
                {variant.ml} ml
                <br />
                {outOfStock ? 'Sold out' : formatINR(variant.price)}
              </button>
            );
          })}
        </div>

        <div className="my-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onAddToBag}
            className="min-h-[44px] rounded-full border border-[#6e1a1e] bg-[#6e1a1e] px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
          >
            Add to bag
          </button>
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#e2bd72]/70 px-5 py-2 text-xs font-bold text-[#f3e7d3] hover:border-[#c9a04e] transition-colors"
          >
            Full details
          </Link>
        </div>
      </div>
    </section>
  );
}
