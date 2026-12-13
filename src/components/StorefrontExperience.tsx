'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type WheelEvent,
} from 'react';
import { type Product } from '@/data/products';
import { useBag } from './BagContext';
import { Carousel } from './Carousel';
import { Collection } from './Collection';
import { Notes } from './Notes';
import { ProductStory } from './ProductStory';
import { TravellingBottle } from './TravellingBottle';

interface StorefrontExperienceProps {
  products: Product[];
}

export function StorefrontExperience({ products }: StorefrontExperienceProps) {
  const { addItem } = useBag();
  const [cur, setCur] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(1);

  const s0Ref = useRef<HTMLDivElement>(null);
  const s1Ref = useRef<HTMLDivElement>(null);
  const s2Ref = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const rollRef = useRef<HTMLDivElement>(null);
  const travellerRef = useRef<HTMLDivElement>(null);

  const animRef = useRef({
    u: 0,
    target: 0,
    sy: 0,
    rolled: 0,
    last: 0,
    cur: 0,
    drag: null as { x: number; t: number; px: number; v: number } | null,
    moved: false,
    snapTimer: undefined as ReturnType<typeof setTimeout> | undefined,
  });

  const mod = useCallback(
    (n: number) => ((n % products.length) + products.length) % products.length,
    [products.length]
  );

  const aim = useCallback(
    (v: number) => {
      animRef.current.target = v;
      const next = mod(Math.round(v));
      if (next !== animRef.current.cur) {
        animRef.current.cur = next;
        setCur(next);
      }
    },
    [mod]
  );

  const go = useCallback(
    (delta: number) => aim(Math.round(animRef.current.target) + delta),
    [aim]
  );

  const near = useCallback(
    (index: number) => go(mod(index - Math.round(animRef.current.target) + 2) - 2),
    [go, mod]
  );

  useEffect(() => {
    const state = animRef.current;
    state.sy = window.scrollY;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const getBox = (el: HTMLElement | null) => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0, top: 0 };
      const r = el.getBoundingClientRect();
      const sec = el.closest('section')?.getBoundingClientRect() || r;
      return {
        x: r.left,
        y: r.top - sec.top,
        w: r.width,
        h: r.height,
        top: sec.top + window.scrollY,
      };
    };

    let rafId = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - state.last) / 1000 || 0.016);
      state.last = now;
      const ease = (rate: number) => (calm ? 1 : 1 - Math.exp(-rate * dt));

      state.u += (state.target - state.u) * ease(7);
      state.sy += (window.scrollY - state.sy) * ease(12);
      if (Math.abs(window.scrollY - state.sy) < 0.5) state.sy = window.scrollY;

      const k = [s0Ref.current, s1Ref.current, s2Ref.current, dockRef.current].map(getBox);
      const atTop = state.sy < 2;
      const a0 = k[0];
      const gap = Math.min(window.innerWidth * 0.27, 360);

      if (rollRef.current) {
        const items = Array.from(rollRef.current.children) as HTMLElement[];
        items.forEach((el, i) => {
          const d = mod(i - state.u + 2) - 2;
          const ad = Math.abs(d);
          const opacity =
            !atTop && i === state.cur ? 0 : Math.max(0, Math.min(1, (2 - ad) * 2));
          const phase = now * 0.0018 + i * 1.55;
          const swirlX = calm ? 0 : Math.cos(phase) * 7;
          const swirlY = calm ? 0 : Math.sin(phase * 1.25) * 9 - Math.sin(ad * Math.PI) * 14;
          const swirlRot = calm ? 0 : Math.sin(phase) * 2.5 + Math.sin(d * Math.PI) * 8;
          el.style.cssText = `left:${a0.x}px;top:${a0.y}px;width:${a0.w}px;height:${a0.h}px;transform:translate(${d * gap + swirlX}px,${-d * window.innerHeight * 0.09 + swirlY}px) scale(${1 - Math.min(ad, 2) * 0.24}) rotate(${d * 6 + swirlRot}deg);opacity:${opacity};z-index:${ad < 0.5 ? 3 : 2}`;
        });
      }

      let idx = 0;
      while (idx < 2 && state.sy >= k[idx + 1].top) idx++;
      const a = k[idx];
      const b = k[idx + 1];
      const denom = Math.max(1, b.top - a.top);
      const t = Math.max(0, Math.min(1, (state.sy - a.top) / denom));
      const lerp = (prop: 'x' | 'y' | 'w' | 'h') => a[prop] + (b[prop] - a[prop]) * t;
      const y = state.sy >= k[3].top ? k[3].top + k[3].y : window.scrollY + lerp('y');

      if (travellerRef.current) {
        travellerRef.current.style.cssText = `opacity:${atTop ? 0 : 1};width:${lerp('w')}px;height:${lerp('h')}px;transform:translate(${lerp('x')}px,${y}px) rotate(${Math.sin(t * Math.PI) * (idx % 2 ? -14 : 14)}deg)`;
      }

      rafId = requestAnimationFrame(frame);
    };

    const stand = () => {
      const el = s0Ref.current;
      if (!el) return;
      const s = Math.max(window.innerWidth / 1344, window.innerHeight / 756);
      el.style.top = `${window.innerHeight / 2 + 756 * 0.265 * s - el.offsetHeight}px`;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (window.scrollY < 200) {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }
    };

    const onPointerMove = (e: globalThis.PointerEvent) => {
      const drag = state.drag;
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) state.moved = true;
      drag.v = e.clientX - drag.px;
      drag.px = e.clientX;
      if (state.moved) aim(drag.t - dx / 240);
    };

    const onPointerUp = () => {
      if (state.drag && state.moved) {
        aim(
          Math.round(
            state.target - Math.max(-1.5, Math.min(1.5, state.drag.v / 30))
          )
        );
      }
      state.drag = null;
    };

    stand();
    window.addEventListener('resize', stand);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', stand);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [aim, go, mod]);

  const handleWheel = (e: WheelEvent<HTMLElement>) => {
    if (window.scrollY > 5 || e.ctrlKey) return;
    const side = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    let d = ((side ? e.deltaX : e.deltaY) * (e.deltaMode ? 32 : 1)) / 320;
    const state = animRef.current;
    if (!side) {
      const n = Math.max(0, Math.min(3, state.rolled + d));
      d = n - state.rolled;
      state.rolled = n;
      if (!d) return;
    }
    e.preventDefault();
    aim(state.target + d);
    clearTimeout(state.snapTimer);
    state.snapTimer = setTimeout(() => go(0), 160);
  };

  const handlePointerDown = (e: PointerEvent<HTMLElement>) => {
    animRef.current.drag = {
      x: e.clientX,
      t: animRef.current.target,
      px: e.clientX,
      v: 0,
    };
    animRef.current.moved = false;
  };

  const currentProduct = products[cur] || products[0];
  const selectedVariant = currentProduct.sizes[sizeIdx] || currentProduct.sizes[1];

  return (
    <>
      <TravellingBottle product={currentProduct} travellerRef={travellerRef} />
      <Carousel
        products={products}
        currentIndex={cur}
        product={currentProduct}
        rollRef={rollRef}
        s0Ref={s0Ref}
        onGo={go}
        onSelectIndex={(i) => {
          if (!animRef.current.moved) near(i);
        }}
        onDiscover={() => document.getElementById('product')?.scrollIntoView()}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
      />
      <ProductStory
        product={currentProduct}
        selectedSizeIndex={sizeIdx}
        s1Ref={s1Ref}
        onSelectSize={setSizeIdx}
        onAddToBag={() => addItem(currentProduct.slug, selectedVariant.ml, 1)}
      />
      <Notes product={currentProduct} s2Ref={s2Ref} />
      <Collection
        products={products}
        currentIndex={cur}
        dockRef={dockRef}
        onPickProduct={(i) => {
          if (i !== cur) near(i);
          document.getElementById('product')?.scrollIntoView();
        }}
      />
    </>
  );
}
