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
      <div className="group overflow-hidden rounded-lg border border-cyan-500/20 transition-all duration-300 hover:border-cyan-400/50" style={{ background: 'rgba(10,10,15,0.8)', boxShadow: '0 0 0 0 rgba(0,255,245,0)' }}>
        <div className="aspect-square overflow-hidden relative" style={{ borderBottom: '1px solid rgba(0,255,245,0.15)' }}>
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
          ) : (
            <div className="w-full h-full flex items-center justify-center" style={{ background: '#111827' }}>
              <ImageOff className="w-12 h-12 text-cyan-500/20" />
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <Badge className="absolute top-2 left-2 font-mono text-xs" style={{ background: '#ff00ff', boxShadow: '0 0 10px rgba(255,0,255,0.5)' }}>
              {product.discount_percent}% OFF
            </Badge>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(10,10,15,0.8)' }}>
              <Badge className="font-mono text-xs border border-red-500/50 bg-transparent text-red-400">SOLD OUT</Badge>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <Badge className="absolute top-2 right-2 font-mono text-xs bg-amber-500/80">LOW STOCK</Badge>
          )}
        </div>
        <div className="p-4">
          {product.category?.name && (
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-500/70 mb-1 block">{product.category.name}</span>
          )}
          <h3 className="font-mono text-sm text-gray-200 line-clamp-2 mb-3 group-hover:text-cyan-300 transition-colors">{product.name}</h3>
          <div className="flex items-baseline gap-2">
            {hasPriceRange ? (
              <span className="font-mono font-bold text-lg" style={{ color: '#00fff5' }}>{formatPrice(product.min_sale_price!)} ~ {formatPrice(product.max_sale_price!)}</span>
            ) : (
              <>
                <span className="font-mono font-bold text-lg" style={{ color: '#00fff5' }}>{formatPrice(product.sale_price)}</span>
                {product.regular_price && product.regular_price > product.sale_price && (
                  <span className="font-mono text-sm text-gray-600 line-through">{formatPrice(product.regular_price)}</span>
                )}
              </>
            )}
          </div>
          {product.track_inventory && product.in_stock && (
            <div className="flex items-center gap-1 mt-2 text-xs font-mono text-gray-500">
              <Package className="w-3 h-3" /><span>{product.stock_quantity} in stock</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
