import express from "express";
import { searchUsers, explorePosts } from "../controllers/searchController.js";

const router = express.Router();

router.get("/search", searchUsers);
router.get("/explore", explorePosts);

export default router;
