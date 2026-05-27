import { Request, Response } from "express";
import {
  getCategoriesService,
  getProductsByCategoryService,
  getBestSellersService,
  getMostViewedService,
} from "../../services/client/product.service";

// ——— GET /products/categories
export const getCategories = async (req: Request, res: Response) => {
  try {
    const categories = await getCategoriesService();
    res.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Lỗi khi lấy danh mục sản phẩm",
    });
  }
};

// ——— GET /products/by-category/:categoryId?page=1&limit=8
export const getProductsByCategory = async (req: Request, res: Response) => {
  try {
    const categoryId = String(req.params.categoryId ?? "");
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 8;

    if (!categoryId) {
      res.status(400).json({
        success: false,
        message: "categoryId là bắt buộc",
      });
      return;
    }

    const result = await getProductsByCategoryService(categoryId, page, limit);

    res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Lỗi khi lấy sản phẩm theo danh mục",
    });
  }
};

// ——— GET /products/best-sellers?page=1&limit=5
export const getBestSellers = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 5;

    const result = await getBestSellersService(page, limit);

    res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Lỗi khi lấy sản phẩm bán chạy nhất",
    });
  }
};

// ——— GET /products/most-viewed?page=1&limit=5
export const getMostViewed = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 5;

    const result = await getMostViewedService(page, limit);

    res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Lỗi khi lấy sản phẩm xem nhiều nhất",
    });
  }
};
