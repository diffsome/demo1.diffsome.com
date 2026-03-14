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
      <div className="group bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#d4a853]/40 transition-all duration-500">
        <div className="aspect-square overflow-hidden relative">
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#111111]">
              <ImageOff className="w-10 h-10 text-[#333333]" />
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <div className="absolute top-4 left-4">
              <span className="text-[10px] tracking-[0.2em] uppercase font-semibold text-[#d4a853] bg-[#0d0d0d]/90 px-3 py-1.5 border border-[#d4a853]/30">
                {product.discount_percent}% Off
              </span>
            </div>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-[#0d0d0d]/80 flex items-center justify-center">
              <span className="text-xs tracking-[0.3em] uppercase text-[#f5e6cc]/60 border border-[#f5e6cc]/20 px-6 py-2">Sold Out</span>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <div className="absolute top-4 right-4">
              <span className="text-[9px] tracking-[0.2em] uppercase text-[#d4a853]/80 bg-[#0d0d0d]/90 px-2 py-1 border border-[#d4a853]/20">
                Limited
              </span>
            </div>
          )}
        </div>
        <div className="p-5">
          {product.category?.name && (
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#d4a853]/50 block mb-2">{product.category.name}</span>
          )}
          <h3 className="text-sm font-light text-[#f5e6cc] tracking-wide line-clamp-2 mb-3 group-hover:text-[#d4a853] transition-colors duration-300">{product.name}</h3>
          <div className="flex items-baseline gap-3">
            {hasPriceRange ? (
              <span className="text-lg font-light text-[#d4a853] tracking-wide">
                {formatPrice(product.min_sale_price!)} &mdash; {formatPrice(product.max_sale_price!)}
              </span>
            ) : (
              <>
                <span className="text-lg font-light text-[#d4a853] tracking-wide">{formatPrice(product.sale_price)}</span>
                {product.regular_price && product.regular_price > product.sale_price && (
                  <span className="text-xs line-through text-[#f5e6cc]/20 tracking-wide">{formatPrice(product.regular_price)}</span>
                )}
              </>
            )}
          </div>
          {product.track_inventory && product.in_stock && (
            <div className="flex items-center gap-1.5 mt-3 text-[10px] tracking-[0.15em] uppercase text-[#f5e6cc]/20">
              <Package className="w-3 h-3" />{product.stock_quantity} available
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
