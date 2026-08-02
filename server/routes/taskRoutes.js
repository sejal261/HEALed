import express from "express";
import Task from "../models/Task.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id });
  res.json(tasks);
});

router.post("/", auth, async (req, res) => {
  const { task } = req.body;
  const newTask = new Task({ userId: req.user.id, task });
  await newTask.save();
  res.json(newTask);
});

// Update Task
router.put("/:id", auth, async (req, res) => {
  try {
    const { task } = req.body;
    let existingTask = await Task.findById(req.params.id);
    if (!existingTask) return res.status(404).json({ msg: "Task not found" });

    // Check user ownership
    if (existingTask.userId.toString() !== req.user.id) {
      return res.status(401).json({ msg: "Not authorized" });
    }

    existingTask.task = task;
    await existingTask.save();
    res.json(existingTask);
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

// Delete Task
router.delete("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ msg: "Task not found" });

    if (task.userId.toString() !== req.user.id) {
      return res.status(401).json({ msg: "Not authorized" });
    }

    await task.deleteOne();
    res.json({ msg: "Task removed" });
  } catch (err) {
    res.status(500).json({ msg: "Server Error" });
  }
});

export default router;
