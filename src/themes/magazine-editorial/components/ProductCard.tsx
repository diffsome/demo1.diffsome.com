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
      <div className="group">
        <div className="aspect-[3/4] overflow-hidden relative bg-[#f0f0ec]">
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImageOff className="w-12 h-12 text-[#8d99ae]/30" />
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <div className="absolute top-4 left-4 bg-[#e63946] text-white text-[10px] tracking-[0.15em] uppercase font-bold px-3 py-1.5">
              {product.discount_percent}% Off
            </div>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-[#2b2d42]/60 flex items-center justify-center">
              <span className="text-white text-xs tracking-[0.3em] uppercase font-bold">Sold Out</span>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <div className="absolute top-4 right-4 bg-white text-[#2b2d42] text-[9px] tracking-[0.2em] uppercase font-bold px-2.5 py-1">
              Limited
            </div>
          )}
        </div>
        <div className="pt-4 pb-2">
          {product.category?.name && (
            <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-[#e63946] block mb-1.5">{product.category.name}</span>
          )}
          <h3 className="text-sm font-bold text-[#2b2d42] line-clamp-2 mb-2 leading-snug group-hover:text-[#e63946] transition-colors" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
            {product.name}
          </h3>
          <div className="flex items-baseline gap-2">
            {hasPriceRange ? (
              <span className="text-base font-bold text-[#2b2d42]">{formatPrice(product.min_sale_price!)} &mdash; {formatPrice(product.max_sale_price!)}</span>
            ) : (
              <>
                <span className="text-base font-bold text-[#2b2d42]">{formatPrice(product.sale_price)}</span>
                {product.regular_price && product.regular_price > product.sale_price && (
                  <span className="text-xs text-[#8d99ae] line-through">{formatPrice(product.regular_price)}</span>
                )}
              </>
            )}
          </div>
          {product.track_inventory && product.in_stock && (
            <div className="flex items-center gap-1.5 mt-2 text-[10px] tracking-[0.15em] uppercase text-[#8d99ae]">
              <Package className="w-3 h-3" />{product.stock_quantity} left
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
