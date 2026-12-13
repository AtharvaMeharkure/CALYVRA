'use client';

import { type RefObject } from 'react';
import { type Product } from '@/data/products';

interface NotesProps {
  product: Product;
  s2Ref: RefObject<HTMLDivElement | null>;
}

export function Notes({ product, s2Ref }: NotesProps) {
  return (
    <section
      id="notes"
      className="calyvra-section grid grid-cols-1 md:grid-cols-[1fr_300px_1fr] items-center gap-6 text-center md:text-left"
    >
      <div>
        <h2 className="mb-8 text-[clamp(2rem,3.5vw,3rem)]">
          Three movements, one signature.
        </h2>
        <h3 className="mt-7 border-b border-[#c9a04e] pb-1.5 text-base text-[#d9a441]">
          Top notes, first fifteen minutes
        </h3>
        <p className="serif mt-2.5 text-[2rem] leading-[1.35] italic">
          {product.topNotes.map((n, i) => (
            <span key={n}>
              {n}
              {i < product.topNotes.length - 1 && <br />}
            </span>
          ))}
        </p>
      </div>

      <div ref={s2Ref} className="calyvra-slot mx-auto" id="s2" />

      <div className="md:text-right">
        <h3 className="mt-7 border-b border-[#c9a04e] pb-1.5 text-base text-[#d9a441]">
          Heart notes, from the first hour
        </h3>
        <p className="serif mt-2.5 text-[2rem] leading-[1.35] italic">
          {product.heartNotes.map((n, i) => (
            <span key={n}>
              {n}
              {i < product.heartNotes.length - 1 && <br />}
            </span>
          ))}
        </p>
        <h3 className="mt-7 border-b border-[#c9a04e] pb-1.5 text-base text-[#d9a441]">
          Base notes, what stays on the skin
        </h3>
        <p className="serif mt-2.5 text-[2rem] leading-[1.35] italic">
          {product.baseNotes.map((n, i) => (
            <span key={n}>
              {n}
              {i < product.baseNotes.length - 1 && <br />}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
