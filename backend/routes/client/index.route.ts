import { Application } from "express";
import { userRoutes } from "./user.route";
import { productRoutes } from "./product.route";

const clientRoutes = (app: Application) => {
  app.use("/user", userRoutes);
  app.use("/products", productRoutes);
};
export default clientRoutes;