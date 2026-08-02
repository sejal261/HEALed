import express from "express";
import CommunityMessage from "../models/CommunityMessage.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

// Get recent messages (Limit 50)
router.get("/", auth, async (req, res) => {
    try {
        const messages = await CommunityMessage.find()
            .populate("userId", "name")
            .sort({ createdAt: 1 }) // Oldest first for chat flow
            .limit(50);
        res.json(messages);
    } catch (err) {
        res.status(500).json({ msg: "Server Error" });
    }
});

// Post a message
router.post("/", auth, async (req, res) => {
    try {
        const { text } = req.body;
        if (!text) return res.status(400).json({ msg: "Message is required" });

        const newMessage = new CommunityMessage({
            userId: req.user.id,
            text,
        });

        await newMessage.save();
        // Populate name before sending back
        await newMessage.populate("userId", "name");

        res.json(newMessage);
    } catch (err) {
        res.status(500).json({ msg: "Server Error" });
    }
});

export default router;
