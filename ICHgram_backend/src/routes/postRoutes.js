import express from "express";
import {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
  getUserPosts,
  getMyPosts,
} from "../controllers/postController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

router.get("/", getAllPosts);

router.get("/user/:id", getUserPosts);

router.get("/my", authMiddleware, getMyPosts);

router.get("/:id", getPostById);

router.post("/", authMiddleware, upload.single("image"), createPost);

router.put("/:id", authMiddleware, upload.single("image"), updatePost);

router.delete("/:id", authMiddleware, deletePost);

export default router;
