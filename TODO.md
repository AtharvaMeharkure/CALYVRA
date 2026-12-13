# CALYVRA: build TODO

Source: `reference/calyvra.html`. Keep its design. Work top to bottom, one phase at a time.
After each phase, test at 390x844 and 1366x768, then tick the boxes.

## Inputs from owner
- [ ] WhatsApp business number
- [ ] Real notes, taglines and descriptions (4 perfumes)
- [ ] Confirm prices: 10 ml ₹299, 20 ml ₹499, 60 ml ₹1,199
- [ ] Stock per perfume and size
- [ ] Razorpay account (KYC done), domain, support email, phone, address
- [ ] Shipping charges and refund rules

## 1. Project setup
- [x] Next.js (App Router, TypeScript) + Tailwind
- [x] Extract base64 images to `/public` as WebP
- [x] Split the HTML into components: Header, Carousel, TravellingBottle, ProductStory, Notes, Collection, Bag, Footer
- [x] Move product data to one typed file (later the database)
- [x] Add `.env.example`

## 2. Responsive fixes
- [x] Use `svh` units and `clamp()` sizing
- [x] Bottle stands on the podium at all sizes (360px to 1920px)
- [x] No text or button overlap on 768px-high laptops
- [x] Story text and size buttons do not collide with the bottle on phones
- [x] Full-width bag on phones, 44px tap targets
- [x] Swipe works without blocking vertical scroll
- [x] No horizontal page scroll
- [x] Respect `prefers-reduced-motion`

## 3. Content
- [ ] Replace all placeholder notes and descriptions
- [x] Product page for each perfume
- [x] Contact, shipping, refund, privacy, terms and 404 pages

## 4. Database
- [x] SQLite / LibSQL tables: products, variants, orders, order_items, visits
- [x] Server-only DB access via API routes & Server Components

## 5. Checkout and payments
- [x] Persistent bag
- [x] Checkout form with email and PIN code validation
- [x] Server-side price and total calculation
- [ ] Razorpay order, signature check and webhook *(skipped per owner)*
- [x] Reduce stock only after verified order placement
- [x] Confirmation view and order tracking (`/track`)
- [ ] WhatsApp order button *(skipped per owner)*

## 6. Admin
- [x] Login-protected `/admin`
- [x] Manage orders, products, prices and stock
- [x] Visitor count and active visit logs (no raw IPs)

## 7. Launch
- [x] SEO metadata, Open Graph, favicon, sitemap
- [ ] Lighthouse 90+ on mobile
- [x] Rate limiting, no secrets in client code
- [ ] Full test order in production
- [ ] Deploy to Vercel and connect domain
