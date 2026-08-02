import Blog from "../models/Blog.js";

export const createBlog = async (req, res) => {
  const blog = new Blog({ userId: req.user.id, title: req.body.title, content: req.body.content });
  await blog.save();
  res.json(blog);
};

export const getBlogs = async (req, res) => {
  const blogs = await Blog.find().populate("userId", "name");
  res.json(blogs);
};
