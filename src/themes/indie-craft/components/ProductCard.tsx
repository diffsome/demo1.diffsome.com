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
      <div className="group bg-[#faf3e8] border-2 border-dashed border-[#3a3a3a]/40 rounded-sm overflow-hidden hover:border-[#9c3d28] transition-all duration-300" style={{ transform: 'rotate(-0.5deg)' }}>
        <div className="aspect-square overflow-hidden relative border-b-2 border-dashed border-[#3a3a3a]/30">
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" style={{ filter: 'saturate(0.85)' }} />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#f0e6d3]">
              <ImageOff className="w-12 h-12 text-[#c49f3c]/30" />
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <div className="absolute top-3 left-3 bg-[#9c3d28] text-[#faf3e8] font-serif text-xs italic px-3 py-1 border border-dashed border-[#faf3e8]/50" style={{ transform: 'rotate(-3deg)' }}>
              {product.discount_percent}% off
            </div>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-[#faf3e8]/85 flex items-center justify-center">
              <span className="font-serif text-2xl italic text-[#9c3d28] border-2 border-dashed border-[#9c3d28] px-6 py-2" style={{ transform: 'rotate(-6deg)' }}>Sold Out</span>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <div className="absolute top-3 right-3 bg-[#c49f3c] text-white font-serif text-[10px] italic px-2 py-1 border border-dashed border-[#3a3a3a]/30">
              Few left
            </div>
          )}
        </div>
        <div className="p-4">
          {product.category?.name && (
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#3d6b4f] font-bold block mb-1">{product.category.name}</span>
          )}
          <h3 className="font-serif text-base font-bold text-[#3a3a3a] line-clamp-2 mb-2 group-hover:text-[#9c3d28] transition-colors">{product.name}</h3>
          <div className="flex items-baseline gap-2 border-t border-dashed border-[#3a3a3a]/20 pt-2">
            {hasPriceRange ? (
              <span className="font-serif text-lg font-bold text-[#9c3d28] italic">{formatPrice(product.min_sale_price!)} ~ {formatPrice(product.max_sale_price!)}</span>
            ) : (
              <>
                <span className="font-serif text-lg font-bold text-[#9c3d28] italic">{formatPrice(product.sale_price)}</span>
                {product.regular_price && product.regular_price > product.sale_price && (
                  <span className="text-xs line-through text-[#3a3a3a]/40 font-serif">{formatPrice(product.regular_price)}</span>
                )}
              </>
            )}
          </div>
          {product.track_inventory && product.in_stock && (
            <div className="flex items-center gap-1 mt-2 text-[10px] text-[#3d6b4f] italic font-serif">
              <Package className="w-3 h-3" />{product.stock_quantity} in stock
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
