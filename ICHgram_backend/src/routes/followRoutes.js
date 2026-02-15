import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import {
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
} from "../controllers/followController.js";

const router = express.Router();

router.post("/:userId", authMiddleware, followUser);
router.delete("/:userId", authMiddleware, unfollowUser);

router.get("/followers/:userId", getFollowers);
router.get("/following/:userId", getFollowing);

export default router;
