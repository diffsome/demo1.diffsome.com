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
      <div className="group bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300">
        <div className="aspect-square overflow-hidden relative">
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#f8fbff] to-[#e2e8f0]">
              <ImageOff className="w-10 h-10 text-gray-200" />
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <Badge className="absolute top-3 left-3 bg-[#0ea5e9] text-white border-0 text-xs font-medium rounded-full px-2.5">
              {product.discount_percent}% off
            </Badge>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center">
              <span className="text-sm font-semibold text-[#1e3a5f] tracking-wide">Sold Out</span>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <Badge className="absolute top-3 right-3 bg-amber-50 text-amber-600 border border-amber-200 text-[10px] font-medium rounded-full">Low Stock</Badge>
          )}
        </div>
        <div className="p-5">
          {product.category?.name && (
            <span className="text-[11px] font-medium text-[#60a5fa] uppercase tracking-wider">{product.category.name}</span>
          )}
          <h3 className="text-sm font-semibold text-[#1e3a5f] mt-1 mb-3 line-clamp-2 leading-snug">{product.name}</h3>
          <div className="flex items-baseline gap-2">
            {hasPriceRange ? (
              <span className="text-lg font-semibold text-[#1e3a5f]">{formatPrice(product.min_sale_price!)} ~ {formatPrice(product.max_sale_price!)}</span>
            ) : (
              <>
                <span className="text-lg font-semibold text-[#1e3a5f]">{formatPrice(product.sale_price)}</span>
                {product.regular_price && product.regular_price > product.sale_price && (
                  <span className="text-sm text-gray-300 line-through">{formatPrice(product.regular_price)}</span>
                )}
              </>
            )}
          </div>
          {product.track_inventory && product.in_stock && (
            <div className="flex items-center gap-1.5 mt-3 text-[11px] text-gray-300">
              <Package className="w-3 h-3" />{product.stock_quantity} in stock
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
