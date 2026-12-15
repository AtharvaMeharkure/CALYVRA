'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react';
import { type Product } from '@/data/products';
import { useBag } from './BagContext';
import { BrandHero } from './BrandHero';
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
    const homeEl = document.getElementById('home');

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

    let homeTop = homeEl?.offsetTop ?? 0;
    let rafId = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - state.last) / 1000 || 0.016);
      state.last = now;
      const ease = (rate: number) => (calm ? 1 : 1 - Math.exp(-rate * dt));

      state.u += (state.target - state.u) * ease(4.5);
      if (Math.abs(state.target - state.u) < 0.0002) state.u = state.target;

      state.sy += (window.scrollY - state.sy) * ease(12);
      if (Math.abs(window.scrollY - state.sy) < 0.4) state.sy = window.scrollY;

      const k = [s0Ref.current, s1Ref.current, s2Ref.current, dockRef.current].map(getBox);
      const atTop = state.sy <= homeTop + 4;
      const a0 = k[0];
      const gap = Math.min(window.innerWidth * 0.27, 360);

      if (rollRef.current) {
        const items = Array.from(rollRef.current.children) as HTMLElement[];
        items.forEach((el, i) => {
          const d = mod(i - state.u + 2) - 2;
          const ad = Math.abs(d);
          const opacity =
            !atTop && i === state.cur ? 0 : Math.max(0, Math.min(1, (2 - ad) * 1.6));
          const sideWeight = calm ? 0 : Math.min(ad, 1);
          const floatY = sideWeight * Math.sin(now * 0.0022 + i * 1.7) * 9;
          const floatRot = sideWeight * Math.cos(now * 0.0018 + i * 1.7) * 2.5;
          const swirlY = calm ? 0 : -Math.sin(Math.min(ad, 1) * Math.PI) * 22;
          const swirlRot = calm ? 0 : Math.sin(d * Math.PI) * 7;
          const scale = 1 - Math.min(ad, 2) * 0.22;
          const bright = 1 - Math.min(ad, 1.5) * 0.22;
          el.style.left = `${a0.x}px`;
          el.style.top = `${a0.y}px`;
          el.style.width = `${a0.w}px`;
          el.style.height = `${a0.h}px`;
          el.style.transform = `translate3d(${d * gap}px,${-d * window.innerHeight * 0.08 + swirlY + floatY}px,0) scale(${scale}) rotate(${d * 6 + swirlRot + floatRot}deg)`;
          el.style.opacity = String(opacity);
          el.style.filter = `brightness(${bright})`;
          el.style.zIndex = ad < 0.5 ? '3' : '2';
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
        travellerRef.current.style.opacity = atTop ? '0' : '1';
        travellerRef.current.style.width = `${lerp('w')}px`;
        travellerRef.current.style.height = `${lerp('h')}px`;
        travellerRef.current.style.transform = `translate3d(${lerp('x')}px,${y}px,0) rotate(${Math.sin(t * Math.PI) * (idx % 2 ? -14 : 14)}deg)`;
      }

      rafId = requestAnimationFrame(frame);
    };

    const stand = () => {
      homeTop = homeEl?.offsetTop ?? 0;
      const el = s0Ref.current;
      if (!el) return;
      const idealTop = window.innerHeight * 0.43 - el.offsetHeight / 2;
      el.style.top = `${Math.max(130, idealTop)}px`;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (Math.abs(window.scrollY - homeTop) < window.innerHeight * 0.6) {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }
    };

    // Non-passive wheel listener so horizontal trackpad/Shift+wheel scrolls the carousel cleanly
    const onWheel = (e: globalThis.WheelEvent) => {
      if (e.ctrlKey) return;
      const dx = e.shiftKey && Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const dy = e.shiftKey ? 0 : e.deltaY;
      if (Math.abs(dx) <= Math.abs(dy) || Math.abs(dx) < 1) return;

      e.preventDefault();
      const step = (dx * (e.deltaMode ? 32 : 1)) / 260;
      aim(state.target + step);
      clearTimeout(state.snapTimer);
      state.snapTimer = setTimeout(() => go(0), 140);
    };

    const onPointerMove = (e: globalThis.PointerEvent) => {
      const drag = state.drag;
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) state.moved = true;
      drag.v = e.clientX - drag.px;
      drag.px = e.clientX;
      if (state.moved) aim(drag.t - dx / 220);
    };

    const onPointerUp = () => {
      if (state.drag && state.moved) {
        aim(
          Math.round(
            state.target - Math.max(-1.5, Math.min(1.5, state.drag.v / 28))
          )
        );
      }
      state.drag = null;
      setTimeout(() => {
        state.moved = false;
      }, 0);
    };

    stand();
    homeEl?.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('resize', stand);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(state.snapTimer);
      homeEl?.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', stand);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [aim, go, mod]);

  const handlePointerDown = (e: PointerEvent<HTMLElement>) => {
    const targetEl = e.target as HTMLElement;
    if (targetEl.closest('#ctl') || targetEl.closest('[role="tablist"]')) return;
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
      <BrandHero
        onDiscover={() =>
          document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })
        }
      />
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
        onDiscover={() =>
          document.getElementById('product')?.scrollIntoView({ behavior: 'smooth' })
        }
        onQuickAdd={() => {
          const quickVariant =
            currentProduct.sizes.find((s) => s.ml === 20) || currentProduct.sizes[0];
          if (quickVariant && quickVariant.stock > 0) {
            addItem(currentProduct.slug, quickVariant.ml, 1);
          }
        }}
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
          document.getElementById('product')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
    </>
  );
}
