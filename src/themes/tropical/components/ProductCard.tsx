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
      <Card className="overflow-hidden hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300 cursor-pointer group rounded-3xl border-2 border-teal-100 bg-white hover:-translate-y-1">
        <div className="aspect-square overflow-hidden relative">
          {product.thumbnail ? (
            <img
              src={product.thumbnail}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#f0fffe] to-[#e6fff9]">
              <ImageOff className="w-12 h-12 text-[#20c997]/40" />
            </div>
          )}
          {product.discount_percent && product.discount_percent > 0 && (
            <Badge className="absolute top-3 left-3 bg-[#ff6b6b] text-white border-0 shadow-lg shadow-red-400/30 rounded-full font-bold px-3 py-1 text-sm">
              {product.discount_percent}% OFF
            </Badge>
          )}
          {!product.in_stock && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
              <Badge className="bg-gray-800 text-white rounded-full px-5 py-1.5 text-sm font-bold">
                Sold Out
              </Badge>
            </div>
          )}
          {product.is_low_stock && product.in_stock && (
            <Badge className="absolute top-3 right-3 bg-[#ffd43b] text-gray-900 border-0 rounded-full text-xs font-bold shadow-md">
              Low Stock
            </Badge>
          )}
        </div>
        <CardContent className="p-5">
          {product.category?.name && (
            <Badge variant="outline" className="mb-2 text-xs border-[#20c997]/30 text-[#0ca678] bg-[#20c997]/5 rounded-full">
              {product.category.name}
            </Badge>
          )}
          <h3 className="font-bold text-gray-800 line-clamp-2 mb-3 min-h-[2.5rem] group-hover:text-[#0ca678] transition-colors">
            {product.name}
          </h3>

          <div className="space-y-2">
            <div className="flex items-baseline gap-2 flex-wrap">
              {hasPriceRange ? (
                <span className="font-extrabold text-xl text-[#0ca678]">
                  {formatPrice(product.min_sale_price!)} ~ {formatPrice(product.max_sale_price!)}
                </span>
              ) : (
                <>
                  <span className="font-extrabold text-xl text-[#0ca678]">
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
                  <Package className="w-3 h-3 text-[#20c997]" />
                  <span>{product.stock_quantity} in stock</span>
                </div>
              </div>
            )}

            {product.sku && (
              <p className="text-xs text-gray-400">
                SKU: {product.sku}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
