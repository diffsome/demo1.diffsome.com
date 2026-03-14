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
      <div className="group cursor-pointer">
        {/* Image - dominant, no border radius, no shadow */}
        <div className="aspect-[4/5] overflow-hidden bg-gray-50 relative border border-gray-100">
          {product.thumbnail ? (
            <img
              src={product.thumbnail}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: "#f7f7f5" }}>
              <ImageOff className="w-8 h-8 text-gray-200" strokeWidth={1} />
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <div className="absolute top-4 left-4">
              <span className="text-[10px] tracking-[0.2em] uppercase text-red-700">
                {product.discount_percent}% off
              </span>
            </div>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
              <span className="text-xs tracking-[0.3em] uppercase text-gray-400">Sold Out</span>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <div className="absolute top-4 right-4">
              <span className="text-[10px] tracking-[0.15em] uppercase text-gray-500">Low Stock</span>
            </div>
          )}
        </div>

        {/* Info - minimal, lots of breathing room */}
        <div className="pt-6 pb-8 space-y-3">
          {product.category?.name && (
            <p className="text-[10px] tracking-[0.25em] uppercase text-gray-400">
              {product.category.name}
            </p>
          )}
          <h3 className="text-sm font-light text-gray-900 line-clamp-1 tracking-wide">
            {product.name}
          </h3>

          <div className="flex items-baseline gap-3">
            {hasPriceRange ? (
              <span className="text-sm font-light tracking-wider" style={{ color: "#1a1a1a" }}>
                {formatPrice(product.min_sale_price!)} ~ {formatPrice(product.max_sale_price!)}
              </span>
            ) : (
              <>
                <span className="text-sm font-light tracking-wider" style={{ color: "#1a1a1a" }}>
                  {formatPrice(product.sale_price)}
                </span>
                {product.regular_price && product.regular_price > product.sale_price && (
                  <span className="text-xs text-gray-300 line-through tracking-wider">
                    {formatPrice(product.regular_price)}
                  </span>
                )}
              </>
            )}
          </div>

          {product.track_inventory && product.in_stock && (
            <div className="flex items-center gap-1.5 text-[10px] tracking-widest uppercase text-gray-400">
              <Package className="w-3 h-3" strokeWidth={1} />
              <span>{product.stock_quantity} in stock</span>
            </div>
          )}

          {product.sku && (
            <p className="text-[10px] tracking-widest text-gray-300 uppercase">
              {product.sku}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
