import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/axios";
import "../../css/Blog.css";

const Blogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await API.get("/blogs");
                setBlogs(res.data);
            } catch (err) {
                setError("Failed to load blogs");
            } finally {
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    if (loading) return <p className="blog-container">Loading blogs...</p>;
    if (error) return <p className="blog-container error">{error}</p>;

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1">
                <Navbar />
                <div className="blog-container">
                    <div className="blog-header">
                        <h1>Blogs</h1>
                        <Link to="/blogs/create" className="btn edit">
                            Create Blog
                        </Link>
                    </div>

                    {/* Blog Grid */}
                    {blogs.length === 0 ? (
                        <p>No blogs found.</p>
                    ) : (
                        <div className="blog-grid">
                            {blogs.map((blog) => (
                                <div className="blog-card small" key={blog._id}>
                                    <h3>{blog.title}</h3>

                                    <p className="blog-excerpt">
                                        {blog.content.length > 120
                                            ? blog.content.substring(0, 120) + "..."
                                            : blog.content}
                                    </p>

                                    <p className="blog-author">
                                        <strong>Author:</strong>{" "}
                                        {blog.author?.name || "Unknown"}
                                    </p>

                                    {/* Card Buttons */}
                                    <div className="card-actions">
                                        <Link
                                            to={`/blogs/${blog._id}`}
                                            className="btn read-more"
                                        >
                                            Read
                                        </Link>

                                        <Link
                                            to={`/blogs/edit/${blog._id}`}
                                            className="btn edit"
                                        >
                                            Edit
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Blogs;
