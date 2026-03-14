import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Package, ImageOff } from "lucide-react";
import type { Product } from "@diffsome/sdk";

interface ProductCardProps { product: Product; }

export function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => "$" + new Intl.NumberFormat("en-US").format(price);
  const hasPriceRange = product.has_options && product.min_sale_price !== null && product.max_sale_price !== null && product.min_sale_price !== product.max_sale_price;

  return (
    <Link to={`/products/${product.slug}`}>
      <div className="group bg-white/70 rounded-2xl overflow-hidden border-2 border-purple-100 hover:border-pink-200 hover:shadow-xl hover:shadow-purple-200/30 hover:-translate-y-1 transition-all duration-300">
        <div className="aspect-square overflow-hidden relative">
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <div className="w-full h-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #f8bbd0 0%, #e1bee7 50%, #bbdefb 100%)" }}>
              <ImageOff className="w-12 h-12 text-white/60" />
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <Badge className="absolute top-3 left-3 bg-gradient-to-r from-pink-400 to-rose-400 text-white border-0 rounded-full px-3 shadow-lg shadow-pink-200/50">
              {product.discount_percent}% OFF
            </Badge>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center">
              <span className="text-lg font-semibold text-purple-400 bg-white/80 px-6 py-2 rounded-full">Sold Out</span>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <Badge className="absolute top-3 right-3 bg-gradient-to-r from-amber-300 to-orange-300 text-white border-0 rounded-full shadow-md">
              Low Stock
            </Badge>
          )}
        </div>
        <div className="p-4">
          {product.category?.name && (
            <span className="text-xs font-medium text-purple-400/70 mb-1 block">{product.category.name}</span>
          )}
          <h3 className="font-semibold text-gray-700 line-clamp-2 mb-2 group-hover:text-purple-600 transition-colors">{product.name}</h3>
          <div className="flex items-baseline gap-2">
            {hasPriceRange ? (
              <span className="text-lg font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                {formatPrice(product.min_sale_price!)} ~ {formatPrice(product.max_sale_price!)}
              </span>
            ) : (
              <>
                <span className="text-lg font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                  {formatPrice(product.sale_price)}
                </span>
                {product.regular_price && product.regular_price > product.sale_price && (
                  <span className="text-sm line-through text-gray-300">{formatPrice(product.regular_price)}</span>
                )}
              </>
            )}
          </div>
          {product.track_inventory && product.in_stock && (
            <div className="flex items-center gap-1 mt-2 text-xs text-purple-400/60">
              <Package className="w-3 h-3" />{product.stock_quantity} in stock
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
