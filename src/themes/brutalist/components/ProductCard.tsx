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
      <div className="group border-4 border-black bg-white hover:bg-black hover:text-white transition-all duration-200">
        <div className="aspect-square overflow-hidden relative border-b-4 border-black">
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover group-hover:grayscale transition-all" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100"><ImageOff className="w-12 h-12 text-gray-300" /></div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <div className="absolute top-0 left-0 bg-red-600 text-white font-mono text-xs font-bold px-3 py-1">{product.discount_percent}% OFF</div>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
              <span className="font-mono text-2xl font-black uppercase">SOLD OUT</span>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <div className="absolute top-0 right-0 bg-yellow-400 text-black font-mono text-[10px] font-bold px-2 py-1">LOW</div>
          )}
        </div>
        <div className="p-4">
          {product.category?.name && <span className="font-mono text-[10px] font-bold uppercase tracking-widest block mb-1 text-gray-500 group-hover:text-gray-300">{product.category.name}</span>}
          <h3 className="font-mono font-black text-sm uppercase line-clamp-2 mb-3">{product.name}</h3>
          <div className="flex items-baseline gap-2 font-mono">
            {hasPriceRange ? (
              <span className="font-black text-xl">{formatPrice(product.min_sale_price!)}~{formatPrice(product.max_sale_price!)}</span>
            ) : (
              <>
                <span className="font-black text-xl">{formatPrice(product.sale_price)}</span>
                {product.regular_price && product.regular_price > product.sale_price && (
                  <span className="text-sm line-through text-gray-400">{formatPrice(product.regular_price)}</span>
                )}
              </>
            )}
          </div>
          {product.track_inventory && product.in_stock && (
            <div className="flex items-center gap-1 mt-2 font-mono text-[10px] uppercase tracking-widest text-gray-500 group-hover:text-gray-300">
              <Package className="w-3 h-3" />{product.stock_quantity} IN STOCK
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
