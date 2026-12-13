# CALYVRA — Maison de Parfum

A deploy-ready static e-commerce storefront for **CALYVRA** with an interactive 4-fragrance carousel, scroll-linked bottle animation, persistent shopping bag, and order-taking checkout.

## Quick Setup Before Going Live

Open `config.js` and update:
1. `orderWebhookUrl` *(optional)*: A [Formspree](https://formspree.io) or [Web3Forms](https://web3forms.com) endpoint URL so every placed order is emailed to you automatically.
2. `supportEmail`, `freeShippingAbove`, and `shippingFee` as needed.

## Deploy

This is a zero-build static website (`index.html`, `styles.css`, `script.js`, `config.js`, `images/`). You can deploy it directly to:

- **Vercel**: Run `npx vercel` in this folder, or connect the Git repository in Vercel Dashboard (Framework Preset: *Other*).
- **Netlify**: Drag and drop this folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **Cloudflare Pages / GitHub Pages**: Publish the root directory directly.
