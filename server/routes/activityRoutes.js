import express from "express";
import Activity from "../models/Activity.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all activities for user
router.get("/", auth, async (req, res) => {
    try {
        const activities = await Activity.find({ userId: req.user.id }).sort({ date: -1 });
        res.json(activities);
    } catch (err) {
        res.status(500).json({ msg: "Server Error" });
    }
});

// Log a new activity
router.post("/", auth, async (req, res) => {
    try {
        const { type, duration } = req.body;
        if (!type || !duration) return res.status(400).json({ msg: "Please fill all fields" });

        const newActivity = new Activity({
            userId: req.user.id,
            type,
            duration,
        });

        await newActivity.save();
        res.json(newActivity);
    } catch (err) {
        res.status(500).json({ msg: "Server Error" });
    }
});

export default router;
