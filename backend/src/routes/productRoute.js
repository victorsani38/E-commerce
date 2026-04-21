import express from "express";
import { adminRoute, protect } from "../middleware/authMiddleware.js";
import { addProduct, deleteProduct, getAllProducts, getByCategory, getFeaturedProducts, getRecommendedProduct, updateFeaturedProduct } from "../controllers/product.js";

const router = express.Router();

router.get("/", protect, adminRoute, getAllProducts);
router.get("/featured", getFeaturedProducts);
router.get("/category/:category", getByCategory);
router.get("/recommended", getRecommendedProduct);
router.post("/create-product", protect, adminRoute, addProduct);
router.post("/update-featured/:id", protect, adminRoute, updateFeaturedProduct);
router.delete("/:id", protect, adminRoute, deleteProduct);

export default router;