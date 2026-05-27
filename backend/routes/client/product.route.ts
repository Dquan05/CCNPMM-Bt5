import { Router } from "express";
import * as controller from "../../controllers/client/product.controller";

const router: Router = Router();

// Public routes — không cần auth
// GET /products/categories
router.get("/categories", controller.getCategories);

// GET /products/by-category/:categoryId?page=1&limit=8
router.get("/by-category/:categoryId", controller.getProductsByCategory);

// GET /products/best-sellers?page=1&limit=5
router.get("/best-sellers", controller.getBestSellers);

// GET /products/most-viewed?page=1&limit=5
router.get("/most-viewed", controller.getMostViewed);

export const productRoutes = router;
