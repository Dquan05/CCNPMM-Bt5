import {
  getAllCategoriesRepo,
  getBestSellersRepo,
  getMostViewedRepo,
  getProductsByCategoryRepo,
  CategoryData,
  ProductData,
} from "../../repositories/client/product.repo";

export interface PaginatedResult<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

// ——— Lấy tất cả danh mục
export const getCategoriesService = async (): Promise<CategoryData[]> => {
  return getAllCategoriesRepo();
};

// ——— Sản phẩm theo danh mục (phân trang — dùng cho lazy loading)
export const getProductsByCategoryService = async (
  categoryId: string,
  page: number = 1,
  limit: number = 8
): Promise<PaginatedResult<ProductData>> => {
  const safePage = Math.max(1, page);
  const safeLimit = Math.min(20, Math.max(1, limit));

  const { products, total } = await getProductsByCategoryRepo(
    categoryId,
    safePage,
    safeLimit
  );

  const totalPages = Math.ceil(total / safeLimit);

  return {
    data: products,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1,
    },
  };
};

// ——— Top 10 bán chạy nhất
export const getBestSellersService = async (
  page: number = 1,
  limit: number = 10
): Promise<PaginatedResult<ProductData>> => {
  const safePage = Math.max(1, page);
  const safeLimit = Math.min(10, Math.max(1, limit)); // Tối đa 10 trong top

  const { products, total } = await getBestSellersRepo(safePage, safeLimit);
  const totalPages = Math.ceil(total / safeLimit);

  return {
    data: products,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1,
    },
  };
};

// ——— Top 10 xem nhiều nhất
export const getMostViewedService = async (
  page: number = 1,
  limit: number = 10
): Promise<PaginatedResult<ProductData>> => {
  const safePage = Math.max(1, page);
  const safeLimit = Math.min(10, Math.max(1, limit));

  const { products, total } = await getMostViewedRepo(safePage, safeLimit);
  const totalPages = Math.ceil(total / safeLimit);

  return {
    data: products,
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages,
      hasNextPage: safePage < totalPages,
      hasPrevPage: safePage > 1,
    },
  };
};
