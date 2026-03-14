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
      <div className="group cursor-pointer rounded-2xl overflow-hidden backdrop-blur-xl bg-white/30 border border-white/20 shadow-xl shadow-purple-500/10 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-1 transition-all duration-500">
        {/* Image */}
        <div className="aspect-square overflow-hidden relative">
          {product.thumbnail ? (
            <img
              src={product.thumbnail}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-100/50 via-purple-100/50 to-pink-100/50">
              <ImageOff className="w-12 h-12 text-purple-300/50" />
            </div>
          )}
          {/* Glass overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {product.discount_percent && product.discount_percent > 0 && (
            <Badge className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white border-0 rounded-xl shadow-lg shadow-pink-500/30">
              {product.discount_percent}% OFF
            </Badge>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 backdrop-blur-sm bg-white/60 flex items-center justify-center">
              <span className="px-4 py-2 bg-white/60 backdrop-blur-md rounded-2xl text-sm font-medium text-gray-600 border border-white/40">
                Sold Out
              </span>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <Badge className="absolute top-3 right-3 bg-amber-500/90 backdrop-blur-sm text-white border-0 rounded-xl text-xs shadow-lg shadow-amber-500/20">
              Low Stock
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="p-5 backdrop-blur-sm bg-white/20">
          {product.category?.name && (
            <span className="inline-block px-2.5 py-1 text-[11px] font-medium text-purple-600 bg-purple-500/10 backdrop-blur-sm rounded-lg border border-purple-500/10 mb-2">
              {product.category.name}
            </span>
          )}
          <h3 className="font-semibold text-gray-800 line-clamp-2 mb-3 min-h-[2.5rem]">
            {product.name}
          </h3>

          <div className="space-y-2">
            <div className="flex items-baseline gap-2 flex-wrap">
              {hasPriceRange ? (
                <span className="font-bold text-lg bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
                  {formatPrice(product.min_sale_price!)} ~ {formatPrice(product.max_sale_price!)}
                </span>
              ) : (
                <>
                  <span className="font-bold text-lg bg-gradient-to-r from-violet-600 to-pink-600 bg-clip-text text-transparent">
                    {formatPrice(product.sale_price)}
                  </span>
                  {product.regular_price && product.regular_price > product.sale_price && (
                    <span className="text-gray-400 text-sm line-through">
                      {formatPrice(product.regular_price)}
                    </span>
                  )}
                </>
              )}
            </div>

            {product.track_inventory && product.in_stock && (
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Package className="w-3 h-3" />
                  <span>{product.stock_quantity} in stock</span>
                </div>
              </div>
            )}

            {product.sku && (
              <p className="text-xs text-gray-400">SKU: {product.sku}</p>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
