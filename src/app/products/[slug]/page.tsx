import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/components/ProductDetailClient';
import { getFullName } from '@/data/products';
import { getCatalogProducts } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const products = await getCatalogProducts();
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: 'Fragrance Not Found' };

  return {
    title: getFullName(product),
    description: `${product.tagline} ${product.description}`,
    openGraph: {
      title: `${getFullName(product)} | CALYVRA`,
      description: product.description,
      images: [{ url: product.image, alt: getFullName(product) }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const products = await getCatalogProducts();
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  return <ProductDetailClient product={product} />;
}
