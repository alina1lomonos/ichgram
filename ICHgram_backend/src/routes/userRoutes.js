import express from "express";
import {
  getUserProfile,
  getMyProfile,
  getUserPosts,
  updateProfile,
  checkUsername,
  followUser,
  unfollowUser,
  searchUsers,
} from "../controllers/userController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

router.get("/search", searchUsers);
router.get("/me", authMiddleware, getMyProfile);
router.get("/check-username", checkUsername);

router.put("/profile", authMiddleware, updateProfile);
router.patch(
  "/profile",
  authMiddleware,
  upload.single("avatar"),
  updateProfile,
);

router.get("/:id", getUserProfile);
router.get("/:id/posts", getUserPosts);

router.post("/:id/follow", authMiddleware, followUser);
router.post("/:id/unfollow", authMiddleware, unfollowUser);

router.put("/:id", authMiddleware, upload.single("avatar"), updateProfile);

export default router;
