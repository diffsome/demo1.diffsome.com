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
      {/* Gradient border wrapper */}
      <div className="p-[2px] rounded-2xl bg-gradient-to-br from-orange-300/40 via-pink-300/40 to-purple-300/40 hover:from-orange-500 hover:via-pink-500 hover:to-purple-600 transition-all duration-500 group">
        <Card className="overflow-hidden rounded-[14px] border-0 bg-white">
          <div className="aspect-square overflow-hidden relative">
            {product.thumbnail ? (
              <img
                src={product.thumbnail}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-50 to-pink-50">
                <ImageOff className="w-12 h-12 text-orange-300" />
              </div>
            )}
            {product.discount_percent && product.discount_percent > 0 && (
              <Badge className="absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white border-0 shadow-lg shadow-pink-500/30 font-bold px-3 py-1">
                {product.discount_percent}% OFF
              </Badge>
            )}
            {!product.in_stock && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center">
                <Badge variant="secondary" className="text-sm bg-gray-900 text-white px-4 py-1.5">Sold Out</Badge>
              </div>
            )}
            {product.is_low_stock && product.in_stock && (
              <Badge className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-yellow-500 text-white border-0 text-xs shadow-md">
                Low Stock
              </Badge>
            )}
          </div>
          <CardContent className="p-5">
            {product.category?.name && (
              <Badge variant="outline" className="mb-2 text-xs border-pink-200 text-pink-600 bg-pink-50/50">
                {product.category.name}
              </Badge>
            )}
            <h3 className="font-semibold text-gray-900 line-clamp-2 mb-3 min-h-[2.5rem] group-hover:text-orange-600 transition-colors">
              {product.name}
            </h3>

            <div className="space-y-2">
              {/* Gradient price tag */}
              <div className="inline-flex items-baseline gap-2 flex-wrap">
                {hasPriceRange ? (
                  <span className="font-extrabold text-lg bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                    {formatPrice(product.min_sale_price!)} ~ {formatPrice(product.max_sale_price!)}
                  </span>
                ) : (
                  <>
                    <span className="font-extrabold text-lg bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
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
                    <Package className="w-3 h-3 text-orange-400" />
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
      </div>
    </Link>
  );
}
