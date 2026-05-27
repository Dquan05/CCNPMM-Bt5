import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import type { Product } from "../../../types/product";
import { ProductCard } from "./ProductCard";

interface HorizontalProductSliderProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  badge?: "best-seller" | "most-viewed";
  products: Product[];
  isLoading: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  accentColor?: "rose" | "violet";
}

const ITEMS_PER_VIEW = 5; // Hiển thị 5 sản phẩm 1 lúc

export const HorizontalProductSlider = ({
  title,
  subtitle,
  icon,
  badge,
  products,
  isLoading,
  currentPage,
  totalPages,
  onPageChange,
  accentColor = "rose",
}: HorizontalProductSliderProps) => {
  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPages;

  const accentClasses = {
    rose: {
      heading: "from-rose-500 to-pink-600",
      dot: "bg-rose-500",
      dotInactive: "bg-rose-200",
      btn: "bg-rose-50 hover:bg-rose-100 text-rose-600 disabled:text-rose-200",
      bar: "bg-gradient-to-r from-rose-500 to-pink-500",
    },
    violet: {
      heading: "from-violet-500 to-purple-600",
      dot: "bg-violet-500",
      dotInactive: "bg-violet-200",
      btn: "bg-violet-50 hover:bg-violet-100 text-violet-600 disabled:text-violet-200",
      bar: "bg-gradient-to-r from-violet-500 to-purple-500",
    },
  }[accentColor];

  return (
    <section className="relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          {/* Color bar */}
          <div className={`w-1 h-8 rounded-full ${accentClasses.bar}`} />
          <div>
            <div className="flex items-center gap-2">
              {icon}
              <h2 className="text-xl font-bold text-gray-800">{title}</h2>
            </div>
            {subtitle && (
              <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>

        {/* Prev / Next buttons */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400 mr-2">
            {currentPage}/{totalPages}
          </span>
          <button
            id={`slider-prev-${badge}`}
            onClick={() => canPrev && onPageChange(currentPage - 1)}
            disabled={!canPrev || isLoading}
            className={`p-2 rounded-xl border transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed ${accentClasses.btn}`}
            aria-label="Trang trước"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            id={`slider-next-${badge}`}
            onClick={() => canNext && onPageChange(currentPage + 1)}
            disabled={!canNext || isLoading}
            className={`p-2 rounded-xl border transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed ${accentClasses.btn}`}
            aria-label="Trang sau"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Dot indicator */}
      <div className="flex items-center gap-1.5 mb-4">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => onPageChange(i + 1)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i + 1 === currentPage
                ? `w-6 ${accentClasses.dot}`
                : `w-1.5 ${accentClasses.dotInactive}`
            }`}
            aria-label={`Trang ${i + 1}`}
          />
        ))}
      </div>

      {/* Product grid */}
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
        </div>
      ) : products.length === 0 ? (
        <div className="flex items-center justify-center h-32 text-gray-400 text-sm">
          Không có sản phẩm nào
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              badge={badge}
              rank={(currentPage - 1) * ITEMS_PER_VIEW + idx + 1}
            />
          ))}
        </div>
      )}
    </section>
  );
};
