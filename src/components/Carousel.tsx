'use client';

import { type PointerEventHandler, type RefObject, type WheelEventHandler } from 'react';
import { getFullName, type Product } from '@/data/products';

interface CarouselProps {
  products: Product[];
  currentIndex: number;
  product: Product;
  rollRef: RefObject<HTMLDivElement | null>;
  s0Ref: RefObject<HTMLDivElement | null>;
  onGo: (delta: number) => void;
  onSelectIndex: (index: number) => void;
  onDiscover: () => void;
  onWheel: WheelEventHandler<HTMLElement>;
  onPointerDown: PointerEventHandler<HTMLElement>;
}

export function Carousel({
  products,
  product,
  rollRef,
  s0Ref,
  onGo,
  onSelectIndex,
  onDiscover,
  onWheel,
  onPointerDown,
}: CarouselProps) {
  return (
    <section
      id="home"
      className="calyvra-section"
      onWheel={onWheel}
      onPointerDown={onPointerDown}
    >
      <h1 className="max-w-[13em] text-[clamp(1.5rem,2.6vw,2.4rem)]">
        Four eaux de parfum. Pick your card.
      </h1>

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
        className="pointer-events-none absolute right-0 bottom-[74px] left-0 z-[3] text-center text-[#f8efe6] [text-shadow:0_2px_12px_#000]"
      >
        <h2 className="text-[clamp(2rem,5vw,3.6rem)] font-extrabold italic">
          {getFullName(product)}
        </h2>
        <p className="mt-1 tracking-wide">{product.cardTitle}</p>
      </div>

      <div
        id="ctl"
        className="absolute right-0 bottom-5 left-0 z-[3] flex justify-center gap-3"
      >
        <button
          type="button"
          onClick={() => onGo(-1)}
          aria-label="Previous scent"
          className="min-h-[44px] min-w-[44px] rounded-full border border-[#c9a04e] bg-[#4a1518] px-5 py-2 text-sm font-bold text-[#f8efe6] cursor-pointer"
        >
          ←
        </button>
        <button
          type="button"
          id="view"
          onClick={onDiscover}
          className="min-h-[44px] rounded-full border border-[#c9a04e] bg-[#4a1518] px-5 py-2 text-sm font-bold text-[#f8efe6] cursor-pointer"
        >
          Discover this scent
        </button>
        <button
          type="button"
          onClick={() => onGo(1)}
          aria-label="Next scent"
          className="min-h-[44px] min-w-[44px] rounded-full border border-[#c9a04e] bg-[#4a1518] px-5 py-2 text-sm font-bold text-[#f8efe6] cursor-pointer"
        >
          →
        </button>
      </div>
    </section>
  );
}
