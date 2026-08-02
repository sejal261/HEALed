import express from "express";
import Blog from "../models/Blog.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", auth, async (req, res) => {
  const blogs = await Blog.find().populate("userId", "name");
  res.json(blogs);
});

router.post("/", auth, async (req, res) => {
  const { title, content } = req.body;
  const blog = new Blog({ userId: req.user.id, title, content });
  await blog.save();
  res.json(blog);
});

export default router;
