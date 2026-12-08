import express from "express";
import { getBlogAnalytics, getBlogTiming, updateBlogInflation } from "../controllers/blogAnalyticsController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, adminOnly);
router.get("/", getBlogAnalytics);
router.get("/timing", getBlogTiming);
router.put("/:id/inflation", updateBlogInflation);

export default router;