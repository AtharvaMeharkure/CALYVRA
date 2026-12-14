'use client';

import { type PointerEventHandler, type RefObject } from 'react';
import { formatINR, getFullName, type Product } from '@/data/products';

interface CarouselProps {
  products: Product[];
  currentIndex: number;
  product: Product;
  rollRef: RefObject<HTMLDivElement | null>;
  s0Ref: RefObject<HTMLDivElement | null>;
  onGo: (delta: number) => void;
  onSelectIndex: (index: number) => void;
  onDiscover: () => void;
  onQuickAdd: () => void;
  onPointerDown: PointerEventHandler<HTMLElement>;
}

export function Carousel({
  products,
  currentIndex,
  product,
  rollRef,
  s0Ref,
  onGo,
  onSelectIndex,
  onDiscover,
  onQuickAdd,
  onPointerDown,
}: CarouselProps) {
  const defaultVariant = product.sizes.find((s) => s.ml === 20) || product.sizes[0];

  return (
    <section
      id="home"
      className="calyvra-section"
      onPointerDown={onPointerDown}
    >
      <div className="relative z-[3] flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="max-w-[14em] text-[clamp(1.5rem,2.6vw,2.4rem)]">
          Four eaux de parfum. Pick your card.
        </h2>
        <span className="text-xs uppercase tracking-[0.2em] text-[#d9a441]/85">
          {currentIndex + 1} / {products.length}
        </span>
      </div>

      {/* Subtle gold podium spotlight behind center bottle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[min(420px,62vw)] w-[min(420px,62vw)] rounded-full bg-[radial-gradient(circle,rgba(226,189,114,0.14)_0%,rgba(110,26,30,0.06)_48%,transparent_72%)]"
      />

      <div ref={s0Ref} className="calyvra-slot" id="s0" />

      <div id="roll" ref={rollRef}>
        {products.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            className="calyvra-item"
            data-i={i}
            onClick={() => onSelectIndex(i)}
            aria-label={`Select ${getFullName(p)}`}
          >
            <img className="calyvra-bottle" src={p.image} alt={getFullName(p)} />
          </button>
        ))}
      </div>

      <div
        id="name"
        aria-live="polite"
        className="pointer-events-none absolute right-0 bottom-[104px] left-0 z-[3] text-center text-[#f8efe6] [text-shadow:0_2px_12px_#000]"
      >
        <h2 className="text-[clamp(2rem,5vw,3.6rem)] font-extrabold italic">
          {getFullName(product)}
        </h2>
        <p className="mt-1 text-xs sm:text-sm tracking-[0.18em] uppercase text-[#e2bd72]">
          {product.cardTitle}
          {defaultVariant ? ` · ${defaultVariant.ml} ml ${formatINR(defaultVariant.price)}` : ''}
        </p>
      </div>

      {/* Carousel dots */}
      <div
        className="absolute right-0 bottom-[74px] left-0 z-[3] flex justify-center gap-2"
        role="tablist"
        aria-label="Choose fragrance"
      >
        {products.map((p, i) => {
          const active = i === currentIndex;
          return (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={getFullName(p)}
              onClick={() => onSelectIndex(i)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                active
                  ? 'w-7 bg-[#e2bd72]'
                  : 'w-2 bg-[#c9a04e]/40 hover:bg-[#c9a04e]/75'
              }`}
            />
          );
        })}
      </div>

      <div
        id="ctl"
        className="absolute right-0 bottom-4 left-0 z-[3] flex flex-wrap justify-center gap-2.5 px-4"
      >
        <button
          type="button"
          onClick={() => onGo(-1)}
          aria-label="Previous scent"
          className="min-h-[44px] min-w-[44px] rounded-full border border-[#c9a04e] bg-[#4a1518] px-4 py-2 text-sm font-bold text-[#f8efe6] hover:bg-[#6e1a1e] transition-colors cursor-pointer"
        >
          ←
        </button>
        <button
          type="button"
          id="view"
          onClick={onDiscover}
          className="min-h-[44px] rounded-full border border-[#c9a04e] bg-[#4a1518] px-5 py-2 text-sm font-bold text-[#f8efe6] hover:bg-[#6e1a1e] transition-colors cursor-pointer"
        >
          Discover this scent
        </button>
        <button
          type="button"
          onClick={onQuickAdd}
          className="min-h-[44px] rounded-full border border-[#e2bd72] bg-[#0c0809]/80 px-5 py-2 text-sm font-bold text-[#e2bd72] hover:bg-[#6e1a1e] hover:text-white transition-colors cursor-pointer"
        >
          + Add 20 ml
        </button>
        <button
          type="button"
          onClick={() => onGo(1)}
          aria-label="Next scent"
          className="min-h-[44px] min-w-[44px] rounded-full border border-[#c9a04e] bg-[#4a1518] px-4 py-2 text-sm font-bold text-[#f8efe6] hover:bg-[#6e1a1e] transition-colors cursor-pointer"
        >
          →
        </button>
      </div>
    </section>
  );
}
