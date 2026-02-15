import express from "express";
import {
  addComment,
  getPostComments,
} from "../controllers/commentController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/:postId", authMiddleware, addComment);
router.get("/:postId", getPostComments);

export default router;
