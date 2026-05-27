import { Star, ShoppingCart, Eye, TrendingUp } from "lucide-react";
import type { Product } from "../../../types/product";

interface ProductCardProps {
  product: Product;
  badge?: "best-seller" | "most-viewed";
  rank?: number;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);

const formatCount = (count: number): string => {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
  return count.toString();
};

export const ProductCard = ({ product, badge, rank }: ProductCardProps) => {
  return (
    <div className="product-card group relative bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Rank badge */}
      {rank && rank <= 3 && (
        <div
          className={`absolute top-3 left-3 z-10 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-md
          ${rank === 1 ? "bg-yellow-500" : rank === 2 ? "bg-gray-400" : "bg-orange-500"}`}
        >
          {rank}
        </div>
      )}

      {/* Category badge */}
      {badge && (
        <div
          className={`absolute top-3 right-3 z-10 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold text-white shadow-md
          ${badge === "best-seller" ? "bg-rose-500" : "bg-violet-500"}`}
        >
          {badge === "best-seller" ? (
            <>
              <TrendingUp className="w-3 h-3" />
              Bán chạy
            </>
          ) : (
            <>
              <Eye className="w-3 h-3" />
              Xem nhiều
            </>
          )}
        </div>
      )}

      {/* Cover image */}
      <div className="relative overflow-hidden h-44 bg-gradient-to-br from-indigo-50 to-purple-50 flex-shrink-0">
        <img
          src={product.coverUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop";
          }}
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        {/* Category */}
        <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full w-fit">
          {product.categoryName}
        </span>

        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 leading-tight flex-1">
          {product.name}
        </h3>

        {/* Author */}
        <p className="text-xs text-gray-500">{product.author}</p>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-3 h-3 ${
                  star <= Math.round(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-200 fill-gray-200"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.rating})</span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <ShoppingCart className="w-3 h-3" />
            {formatCount(product.soldCount)} đã bán
          </span>
          <span className="flex items-center gap-1">
            <Eye className="w-3 h-3" />
            {formatCount(product.viewCount)} lượt xem
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-50 mt-auto">
          <span className="text-base font-bold text-indigo-600">
            {formatPrice(product.price)}
          </span>
          <button className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors duration-200 active:scale-95">
            <ShoppingCart className="w-3 h-3" />
            Mua ngay
          </button>
        </div>
      </div>
    </div>
  );
};
