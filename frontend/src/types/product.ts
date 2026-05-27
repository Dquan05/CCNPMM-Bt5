// ============================================================
// TypeScript types cho module sản phẩm (Document Store)
// ============================================================

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconUrl: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  coverUrl: string;
  categoryId: string;
  categoryName: string;
  soldCount: number;
  viewCount: number;
  isActive: boolean;
  createdAt: string;
  author: string;
  rating: number;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: Pagination;
}

export interface CategoriesResponse {
  success: boolean;
  data: Category[];
}
