'use client';

import Link from 'next/link';
import { type RefObject } from 'react';
import { formatINR, getFullName, type Product } from '@/data/products';

interface CollectionProps {
  products: Product[];
  currentIndex: number;
  dockRef: RefObject<HTMLDivElement | null>;
  onPickProduct: (index: number) => void;
}

export function Collection({
  products,
  currentIndex,
  dockRef,
  onPickProduct,
}: CollectionProps) {
  return (
    <section id="more" className="calyvra-section">
      <h2 className="mb-10 text-[clamp(2.6rem,8vw,6rem)] text-[#e2bd72]">The collection</h2>
      <div
        id="cards"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
      >
        {products.map((q, i) => {
          const isCurrent = i === currentIndex;
          return (
            <div
              key={q.slug}
              className={`rounded-md border-2 p-4 sm:p-5 text-center transition-colors ${
                isCurrent
                  ? 'border-[#c9a04e] bg-transparent'
                  : 'border-transparent bg-[#8a5a44]/15'
              }`}
            >
              <div className="flex aspect-[3/4] items-center justify-center">
                {isCurrent ? (
                  <div id="dock" ref={dockRef} />
                ) : (
                  <img
                    className="h-full w-full object-contain py-2 rounded"
                    src={q.photo}
                    alt={getFullName(q)}
                  />
                )}
              </div>
              <h3 className="my-3 text-xl sm:text-2xl">{getFullName(q)}</h3>
              <p className="mb-3 flex flex-wrap justify-center gap-3 text-xs">
                {q.sizes.map((s) => (
                  <span key={s.ml}>
                    {s.ml} ml <b className="block text-[#e2bd72]">{formatINR(s.price)}</b>
                  </span>
                ))}
              </p>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onPickProduct(i)}
                  className="min-h-[44px] w-full rounded-full border border-[#e2bd72] px-4 py-2 text-xs font-bold text-[#f3e7d3] cursor-pointer"
                >
                  {isCurrent ? 'Selected' : `Choose ${getFullName(q)}`}
                </button>
                <Link
                  href={`/products/${q.slug}`}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#e2bd72]/40 px-4 py-2 text-xs font-bold text-[#f3e7d3]/85 hover:border-[#c9a04e]"
                >
                  View page
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
