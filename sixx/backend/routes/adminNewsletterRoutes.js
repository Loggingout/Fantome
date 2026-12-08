import express from "express";
import { getNewsletterAnalytics } from "../controllers/newsletterAnalyticsController.js";
import {
  getDigestPreview,
  getDigestSettings,
  saveDigestSettings,
} from "../controllers/newsletterDigestController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, adminOnly);
router.get("/analytics", getNewsletterAnalytics);
router.get("/digests", getDigestSettings);
router.put("/digests/:kind", saveDigestSettings);
router.get("/digests/:kind/preview", getDigestPreview);

export default router;
