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
      <div className="group bg-white border-4 border-black rounded-2xl overflow-hidden hover:-translate-y-2 hover:rotate-1 transition-all duration-300" style={{ boxShadow: '6px 6px 0 #ff1493' }}>
        <div className="aspect-square overflow-hidden relative border-b-4 border-black">
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-[#ffed00]">
              <ImageOff className="w-16 h-16 text-black/20" />
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <div className="absolute top-3 left-3 bg-[#ff1493] text-white font-black text-sm px-3 py-1 border-2 border-black rounded-full" style={{ boxShadow: '2px 2px 0 black', transform: 'rotate(-5deg)' }}>
              -{product.discount_percent}%
            </div>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-[#ffed00]/90 flex items-center justify-center">
              <span className="text-3xl font-black uppercase text-black" style={{ transform: 'rotate(-12deg)', fontFamily: 'Impact, sans-serif' }}>SOLD OUT!</span>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <div className="absolute top-3 right-3 bg-[#ffed00] text-black font-black text-[10px] px-2 py-1 border-2 border-black rounded-full animate-bounce">
              LOW!
            </div>
          )}
        </div>
        <div className="p-4 bg-white">
          {product.category?.name && (
            <span className="inline-block bg-[#0066ff] text-white text-[10px] font-bold px-2 py-0.5 rounded-full border border-black mb-2">{product.category.name}</span>
          )}
          <h3 className="font-black text-base uppercase line-clamp-2 mb-2">{product.name}</h3>
          <div className="flex items-baseline gap-2">
            {hasPriceRange ? (
              <span className="font-black text-2xl text-[#ff1493]">{formatPrice(product.min_sale_price!)} ~ {formatPrice(product.max_sale_price!)}</span>
            ) : (
              <>
                <span className="font-black text-2xl text-[#ff1493]">{formatPrice(product.sale_price)}</span>
                {product.regular_price && product.regular_price > product.sale_price && (
                  <span className="text-sm line-through text-gray-400 font-bold">{formatPrice(product.regular_price)}</span>
                )}
              </>
            )}
          </div>
          {product.track_inventory && product.in_stock && (
            <div className="flex items-center gap-1 mt-2 text-[10px] font-bold uppercase text-gray-500">
              <Package className="w-3 h-3" />{product.stock_quantity} left
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
