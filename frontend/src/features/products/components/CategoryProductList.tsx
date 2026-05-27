import { useEffect, useRef, useCallback } from "react";
import { Loader2, PackageOpen } from "lucide-react";
import { useProductsByCategory } from "../hooks/useProducts";
import { ProductCard } from "./ProductCard";

interface CategoryProductListProps {
  categoryId: string;
  categoryName: string;
}

// Skeleton card
const SkeletonCard = () => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 animate-pulse">
    <div className="h-44 bg-gray-200" />
    <div className="p-4 space-y-3">
      <div className="h-3 bg-gray-200 rounded w-1/3" />
      <div className="h-4 bg-gray-200 rounded w-full" />
      <div className="h-4 bg-gray-200 rounded w-3/4" />
      <div className="h-3 bg-gray-200 rounded w-1/4" />
      <div className="h-8 bg-gray-200 rounded" />
    </div>
  </div>
);

export const CategoryProductList = ({
  categoryId,
  categoryName,
}: CategoryProductListProps) => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useProductsByCategory(categoryId, 8);

  // ——— IntersectionObserver để tự động load thêm khi kéo đến cuối
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    [fetchNextPage, hasNextPage, isFetchingNextPage]
  );

  useEffect(() => {
    const element = loadMoreRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: "0px 0px 200px 0px", // trigger 200px trước khi chạm cuối
      threshold: 0,
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [handleObserver]);

  // Flatten pages thành 1 mảng phẳng
  const allProducts = data?.pages.flatMap((page) => page.data) ?? [];
  const totalProducts = data?.pages[0]?.pagination.total ?? 0;
  const totalPages = data?.pages[0]?.pagination.totalPages ?? 0;
  const loadedPages = data?.pages.length ?? 0;

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-48 text-gray-400 gap-2">
        <PackageOpen className="w-10 h-10" />
        <p className="text-sm">Không thể tải sản phẩm. Vui lòng thử lại.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Info bar */}
      {!isLoading && totalProducts > 0 && (
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">
            Tìm thấy{" "}
            <span className="font-semibold text-gray-800">{totalProducts}</span>{" "}
            tài liệu trong{" "}
            <span className="font-semibold text-indigo-600">{categoryName}</span>
          </p>
          <p className="text-xs text-gray-400">
            Trang {loadedPages}/{totalPages} đã tải
          </p>
        </div>
      )}

      {/* Product grid */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : allProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 text-gray-400 gap-2">
          <PackageOpen className="w-10 h-10" />
          <p className="text-sm">Danh mục này chưa có sản phẩm</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {allProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Sentinel element cho IntersectionObserver */}
      <div ref={loadMoreRef} className="h-4 mt-4" aria-hidden="true" />

      {/* Loading more indicator */}
      {isFetchingNextPage && (
        <div className="flex items-center justify-center py-6 gap-2 text-gray-400">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm">Đang tải thêm sản phẩm...</span>
        </div>
      )}

      {/* End of list */}
      {!hasNextPage && allProducts.length > 0 && !isLoading && (
        <div className="text-center py-6">
          <p className="text-sm text-gray-400">
            ✨ Đã hiển thị tất cả{" "}
            <span className="font-medium text-gray-600">{totalProducts}</span>{" "}
            sản phẩm
          </p>
        </div>
      )}
    </div>
  );
};
