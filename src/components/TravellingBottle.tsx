'use client';

import { type RefObject } from 'react';
import { getFullName, type Product } from '@/data/products';

interface TravellingBottleProps {
  product: Product;
  travellerRef: RefObject<HTMLDivElement | null>;
}

export function TravellingBottle({ product, travellerRef }: TravellingBottleProps) {
  return (
    <div id="traveller" ref={travellerRef}>
      <img className="calyvra-bottle" src={product.image} alt={getFullName(product)} />
    </div>
  );
}
