import { Router } from "express";
import { getChatMessages, getChats } from "../controllers/messageController.js";
import { checkAuth } from "../utils/checkAuth.js";

const router = Router();

router.get("/chats", checkAuth, getChats);

router.get("/:userId", checkAuth, getChatMessages);

//router.post("/:userId", checkAuth, sendMessage);

export default router;
