import ProductFilters from '@/components/product-filters';
import ProductGrid from '@/components/product-grid';
import ProductRecommendations from '@/components/product-recommendations';

export default function Home() {
  return (
    <div className="space-y-12">
      <section>
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight font-headline text-primary">
            Find Your Next Craving
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Discover delicious food from the best local vendors, delivered right to you.
          </p>
        </div>
        <ProductFilters />
      </section>

      <section>
        <h2 className="text-3xl font-bold font-headline mb-6">Featured Products</h2>
        <ProductGrid />
      </section>

      <section>
        <ProductRecommendations />
      </section>
    </div>
  );
}
