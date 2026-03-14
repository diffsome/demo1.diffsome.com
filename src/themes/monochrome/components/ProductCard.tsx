import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, ImageOff } from "lucide-react";
import type { Product } from "@diffsome/sdk";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return "$" + new Intl.NumberFormat("en-US").format(price);
  };

  const hasPriceRange = product.has_options &&
    product.min_sale_price !== null &&
    product.max_sale_price !== null &&
    product.min_sale_price !== product.max_sale_price;

  return (
    <Link to={`/products/${product.slug}`}>
      <Card className="overflow-hidden border-2 border-gray-200 hover:border-black transition-all duration-300 cursor-pointer group rounded-none bg-white shadow-none">
        <div className="aspect-square overflow-hidden relative border-b-2 border-gray-200 group-hover:border-black transition-colors">
          {product.thumbnail ? (
            <img
              src={product.thumbnail}
              alt={product.name}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-50">
              <ImageOff className="w-12 h-12 text-gray-300" strokeWidth={1} />
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <Badge className="absolute top-3 left-3 bg-black text-white border-0 rounded-none text-[10px] uppercase tracking-[0.15em] font-bold px-3 py-1">
              {product.discount_percent}% OFF
            </Badge>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-white/85 flex items-center justify-center">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-black border-2 border-black px-6 py-2">
                Sold Out
              </span>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <Badge className="absolute top-3 right-3 bg-white text-black border-2 border-black rounded-none text-[10px] uppercase tracking-[0.1em] font-bold">
              Low Stock
            </Badge>
          )}
        </div>
        <CardContent className="p-5">
          {product.category?.name && (
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium block mb-2">
              {product.category.name}
            </span>
          )}
          <h3 className="font-bold text-black text-base line-clamp-2 mb-4 min-h-[2.5rem] group-hover:underline underline-offset-4 decoration-2">
            {product.name}
          </h3>

          <div className="space-y-2">
            <div className="flex items-baseline gap-3 flex-wrap">
              {hasPriceRange ? (
                <span className="font-black text-2xl text-black tracking-tight">
                  {formatPrice(product.min_sale_price!)} &ndash; {formatPrice(product.max_sale_price!)}
                </span>
              ) : (
                <>
                  <span className="font-black text-2xl text-black tracking-tight">
                    {formatPrice(product.sale_price)}
                  </span>
                  {product.regular_price && product.regular_price > product.sale_price && (
                    <span className="text-gray-400 text-sm line-through font-light">
                      {formatPrice(product.regular_price)}
                    </span>
                  )}
                </>
              )}
            </div>

            {product.track_inventory && product.in_stock && (
              <div className="flex items-center gap-2 text-[11px] text-gray-400 uppercase tracking-[0.1em]">
                <Package className="w-3 h-3" strokeWidth={1.5} />
                <span>{product.stock_quantity} in stock</span>
              </div>
            )}

            {product.sku && (
              <p className="text-[11px] text-gray-400 uppercase tracking-[0.1em]">
                SKU: {product.sku}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
