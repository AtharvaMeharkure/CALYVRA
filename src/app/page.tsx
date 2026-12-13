import { StorefrontExperience } from '@/components/StorefrontExperience';
import { getCatalogProducts } from '@/lib/store';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const products = await getCatalogProducts();
  return <StorefrontExperience products={products} />;
}
