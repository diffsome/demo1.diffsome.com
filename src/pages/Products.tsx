import { useProducts } from "@/core/hooks/useProducts";
import { ShoppingBag } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { useThemeComponents } from "@/core/providers/ThemeProvider";

function ProductLoadingState() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <Card key={i} className="overflow-hidden">
          <Skeleton className="aspect-square w-full" />
          <CardContent className="p-4 space-y-2">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-24" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ProductEmptyState() {
  return (
    <Card className="border-border/50">
      <CardContent className="p-12 text-center">
        <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
        <h3 className="font-semibold text-foreground mb-2">No products available</h3>
        <p className="text-muted-foreground text-sm">
          There are no products listed yet.
        </p>
      </CardContent>
    </Card>
  );
}

const Products = () => {
  const { Header, Footer, ProductCard, ErrorState } = useThemeComponents();
  const { data: products, isLoading, error, refetch } = useProducts();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 max-w-6xl mx-auto px-4 py-8 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Products</h1>
          <p className="text-muted-foreground">Browse our collection</p>
        </div>

        {isLoading ? (
          <ProductLoadingState />
        ) : error ? (
          <ErrorState
            message="Failed to load products."
            onRetry={refetch}
          />
        ) : !products || products.length === 0 ? (
          <ProductEmptyState />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Products;
