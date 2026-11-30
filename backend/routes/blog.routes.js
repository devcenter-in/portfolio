import express from "express";
import { getBlogs, getBlog } from "../controllers/blog.controller.js";

const router = express.Router();

router.get("/", getBlogs);
router.get("/:slug", getBlog);

export default router;