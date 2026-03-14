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
      <div
        className="group cursor-pointer rounded-xl overflow-hidden border-2 hover:shadow-lg transition-all duration-300"
        style={{ borderColor: "#e8ddd0", backgroundColor: "#fdf5e6" }}
      >
        {/* Image */}
        <div className="aspect-square overflow-hidden relative">
          {product.thumbnail ? (
            <img
              src={product.thumbnail}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: "#f5f0e8" }}>
              <ImageOff className="w-12 h-12" style={{ color: "#d4a574" }} />
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <div
              className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: "#722f37" }}
            >
              {product.discount_percent}% OFF
            </div>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: "rgba(245,240,232,0.85)" }}>
              <span
                className="px-4 py-2 rounded-full text-sm font-serif italic"
                style={{ color: "#6f4e37", backgroundColor: "#fdf5e6", border: "1px solid #d4a574" }}
              >
                Sold Out
              </span>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <div
              className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium"
              style={{ backgroundColor: "#d4a574", color: "#3e2a1a" }}
            >
              Low Stock
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          {product.category?.name && (
            <span
              className="inline-block px-2.5 py-0.5 text-xs font-medium rounded-full mb-2 border"
              style={{ color: "#6f4e37", backgroundColor: "rgba(212,165,116,0.15)", borderColor: "#d4a574" }}
            >
              {product.category.name}
            </span>
          )}
          <h3 className="font-serif font-semibold line-clamp-2 mb-3 min-h-[2.5rem]" style={{ color: "#3e2a1a" }}>
            {product.name}
          </h3>

          <div className="space-y-2">
            <div className="flex items-baseline gap-2 flex-wrap">
              {hasPriceRange ? (
                <span className="font-serif font-bold text-lg" style={{ color: "#6f4e37" }}>
                  {formatPrice(product.min_sale_price!)} ~ {formatPrice(product.max_sale_price!)}
                </span>
              ) : (
                <>
                  <span className="font-serif font-bold text-lg" style={{ color: "#6f4e37" }}>
                    {formatPrice(product.sale_price)}
                  </span>
                  {product.regular_price && product.regular_price > product.sale_price && (
                    <span className="text-sm line-through" style={{ color: "#b8a08a" }}>
                      {formatPrice(product.regular_price)}
                    </span>
                  )}
                </>
              )}
            </div>

            {product.track_inventory && product.in_stock && (
              <div className="flex items-center gap-3 text-xs" style={{ color: "#a0856e" }}>
                <div className="flex items-center gap-1">
                  <Package className="w-3 h-3" />
                  <span>{product.stock_quantity} in stock</span>
                </div>
              </div>
            )}

            {product.sku && (
              <p className="text-xs" style={{ color: "#b8a08a" }}>
                SKU: {product.sku}
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
