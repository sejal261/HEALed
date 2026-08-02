import express from "express";
import Feedback from "../models/Feedback.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
    try {
        const { content } = req.body;
        if (!content) return res.status(400).json({ msg: "Content is required" });

        const feedback = new Feedback({
            userId: req.user.id,
            content,
        });

        await feedback.save();
        res.json(feedback);
    } catch (err) {
        res.status(500).json({ msg: "Server Error" });
    }
});

// Get all feedback (Public)
router.get("/", async (req, res) => {
    try {
        const feedbacks = await Feedback.find()
            .populate("userId", "name")
            .sort({ createdAt: -1 });
        res.json(feedbacks);
    } catch (err) {
        res.status(500).json({ msg: "Server Error" });
    }
});

export default router;
