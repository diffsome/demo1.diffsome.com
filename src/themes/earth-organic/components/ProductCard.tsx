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
      <div className="group overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1" style={{ background: '#faf6f0', border: '2px solid #e8ddd0', boxShadow: '0 4px 20px rgba(107,76,59,0.08)' }}>
        <div className="aspect-square overflow-hidden relative rounded-t-3xl">
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          ) : (
            <div className="w-full h-full flex items-center justify-center" style={{ background: '#f0e8d8' }}><ImageOff className="w-12 h-12" style={{ color: '#d4b896' }} /></div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <Badge className="absolute top-3 left-3 rounded-full px-3 text-white" style={{ background: '#c4703f' }}>{product.discount_percent}% OFF</Badge>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(250,246,240,0.8)' }}>
              <Badge className="rounded-full text-sm px-4 py-1" style={{ background: '#6b4c3b', color: 'white' }}>Sold Out</Badge>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <Badge className="absolute top-3 right-3 rounded-full text-white" style={{ background: '#7c8c6e' }}>Low Stock</Badge>
          )}
        </div>
        <div className="p-5">
          {product.category?.name && (
            <span className="text-xs font-medium px-3 py-1 rounded-full inline-block mb-2" style={{ background: '#e8ddd0', color: '#6b4c3b' }}>{product.category.name}</span>
          )}
          <h3 className="font-semibold line-clamp-2 mb-3 min-h-[2.5rem]" style={{ color: '#6b4c3b' }}>{product.name}</h3>
          <div className="flex items-baseline gap-2">
            {hasPriceRange ? (
              <span className="font-bold text-lg" style={{ color: '#c4703f' }}>{formatPrice(product.min_sale_price!)} ~ {formatPrice(product.max_sale_price!)}</span>
            ) : (
              <>
                <span className="font-bold text-lg" style={{ color: '#c4703f' }}>{formatPrice(product.sale_price)}</span>
                {product.regular_price && product.regular_price > product.sale_price && (
                  <span className="text-sm line-through" style={{ color: '#a08060' }}>{formatPrice(product.regular_price)}</span>
                )}
              </>
            )}
          </div>
          {product.track_inventory && product.in_stock && (
            <div className="flex items-center gap-1 mt-2 text-xs" style={{ color: '#7c8c6e' }}><Package className="w-3 h-3" />{product.stock_quantity} in stock</div>
          )}
        </div>
      </div>
    </Link>
  );
}
