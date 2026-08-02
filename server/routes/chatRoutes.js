import express from "express";
import { startChat, sendMessage } from "../controllers/chatController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", auth, startChat);
router.post("/message", auth, sendMessage);
export default router;
