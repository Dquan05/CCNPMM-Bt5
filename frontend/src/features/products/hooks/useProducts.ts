import {
  useQuery,
  useInfiniteQuery,
} from "@tanstack/react-query";
import type { InfiniteData } from "@tanstack/react-query";
import {
  fetchCategories,
  fetchProductsByCategory,
  fetchBestSellers,
  fetchMostViewed,
} from "../api/product.api";
import type { PaginatedResponse, Product } from "../../../types/product";

// ——— Keys
export const PRODUCT_KEYS = {
  categories: ["categories"] as const,
  byCategory: (categoryId: string) => ["products", "category", categoryId] as const,
  bestSellers: (page: number) => ["products", "best-sellers", page] as const,
  mostViewed: (page: number) => ["products", "most-viewed", page] as const,
};

// ——— Hook: lấy tất cả danh mục
export const useCategories = () =>
  useQuery({
    queryKey: PRODUCT_KEYS.categories,
    queryFn: fetchCategories,
    staleTime: 5 * 60 * 1000, // cache 5 phút
  });

// ——— Hook: Infinite scroll sản phẩm theo danh mục
export const useProductsByCategory = (categoryId: string, limit: number = 8) =>
  useInfiniteQuery<
    PaginatedResponse<Product>,
    Error,
    InfiniteData<PaginatedResponse<Product>>,
    readonly string[],
    number
  >({
    queryKey: PRODUCT_KEYS.byCategory(categoryId),
    queryFn: ({ pageParam }) =>
      fetchProductsByCategory(categoryId, pageParam, limit),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination.hasNextPage
        ? lastPage.pagination.page + 1
        : undefined,
    enabled: !!categoryId,
    staleTime: 2 * 60 * 1000,
  });

// ——— Hook: top bán chạy (regular pagination)
export const useBestSellers = (page: number = 1, limit: number = 5) =>
  useQuery({
    queryKey: PRODUCT_KEYS.bestSellers(page),
    queryFn: () => fetchBestSellers(page, limit),
    staleTime: 2 * 60 * 1000,
  });

// ——— Hook: top xem nhiều (regular pagination)
export const useMostViewed = (page: number = 1, limit: number = 5) =>
  useQuery({
    queryKey: PRODUCT_KEYS.mostViewed(page),
    queryFn: () => fetchMostViewed(page, limit),
    staleTime: 2 * 60 * 1000,
  });
