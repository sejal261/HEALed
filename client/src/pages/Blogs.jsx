import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    API.get("/blogs").then((res) => setBlogs(res.data));
  }, []);

  const submitBlog = async () => {
    if (!title.trim() || !content.trim()) return;
    await API.post("/blogs", { title, content });
    setTitle("");
    setContent("");
    const res = await API.get("/blogs");
    setBlogs(res.data);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container" style={{ paddingTop: '2rem' }}>
        <h2 className="text-3xl font-bold mb-6 text-center" style={{ color: 'var(--primary-dark)' }}>Community Blogs</h2>

        <div className="glass-card mb-8">
          <h3 className="text-xl font-bold mb-4">Share Your Story</h3>
          <div className="flex flex-col gap-4">
            <input
              className="input"
              placeholder="Blog Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              className="input"
              placeholder="Your healing story..."
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            <button onClick={submitBlog} className="btn btn-primary self-end">Post Blog</button>
          </div>
        </div>

        <div className="grid gap-6">
          {blogs.map((blog) => (
            <div key={blog._id} className="glass-card p-6">
              <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--primary)' }}>{blog.title}</h3>
              <p className="text-sm text-muted mb-4">By {blog.userId?.name || 'Anonymous'}</p>
              <p style={{ color: 'var(--text-main)', lineHeight: '1.6' }}>{blog.content}</p>
            </div>
          ))}
          {blogs.length === 0 && (
            <p className="text-center text-muted">No blogs yet. Be the first to share!</p>
          )}
        </div>
      </div>
    </div>
  );
}
