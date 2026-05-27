import axios from "axios";
import type {
  CategoriesResponse,
  PaginatedResponse,
  Product,
} from "../../../types/product";

// Product API dùng baseURL riêng tại root (không phải /user)
const productApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
    ? import.meta.env.VITE_API_BASE_URL.replace("/user", "")
    : "http://localhost:3000",
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

// ——— Lấy tất cả danh mục
export const fetchCategories = async (): Promise<CategoriesResponse> => {
  const res = await productApi.get<CategoriesResponse>("/products/categories");
  return res.data;
};

// ——— Sản phẩm theo danh mục (dùng cho infinite scroll / lazy loading)
export const fetchProductsByCategory = async (
  categoryId: string,
  page: number = 1,
  limit: number = 8
): Promise<PaginatedResponse<Product>> => {
  const res = await productApi.get<PaginatedResponse<Product>>(
    `/products/by-category/${categoryId}`,
    { params: { page, limit } }
  );
  return res.data;
};

// ——— Top 10 bán chạy nhất
export const fetchBestSellers = async (
  page: number = 1,
  limit: number = 5
): Promise<PaginatedResponse<Product>> => {
  const res = await productApi.get<PaginatedResponse<Product>>(
    "/products/best-sellers",
    { params: { page, limit } }
  );
  return res.data;
};

// ——— Top 10 xem nhiều nhất
export const fetchMostViewed = async (
  page: number = 1,
  limit: number = 5
): Promise<PaginatedResponse<Product>> => {
  const res = await productApi.get<PaginatedResponse<Product>>(
    "/products/most-viewed",
    { params: { page, limit } }
  );
  return res.data;
};
