import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import API from "../../api/axios";
import "../../css/Blog.css";
import { useAuth } from "../../auth/AuthContext";

const BlogDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                const res = await API.get(`/blogs/${id}`);
                setBlog(res.data);
            } catch (err) {
                setError("Failed to load blog");
            } finally {
                setLoading(false);
            }
        };

        fetchBlog();
    }, [id]);

    const handleDelete = async () => {
        if (!window.confirm("Are you sure you want to delete this blog?")) return;

        try {
            await API.delete(`/blogs/${id}`);
            navigate("/blogs");
        } catch {
            alert("Failed to delete blog");
        }
    };

    if (loading) return <p className="blog-container">Loading...</p>;
    if (error) return <p className="blog-container error">{error}</p>;
    if (!blog) return null;

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1">
                <Navbar />
                <div className="blog-details-container">
                    <h1>{blog.title}</h1>

                    <p className="blog-author">
                        <strong>Author:</strong> {blog.author?.name}
                    </p>

                    {blog.image && (
                        <img src={blog.image} alt={blog.title} className="blog-image" />
                    )}

                    <p className="blog-content pb-10">{blog.content}</p>

                    <p >
                        <strong>Author:</strong> {blog.author?.name || "Unknown"} <br />
                        <strong>Email:</strong> {blog.author?.email || "Unknown"}
                    </p>

                    <p>
                        <strong>Created At:</strong>{" "}
                        {new Date(blog.createdAt).toLocaleString()}
                    </p>

                    {/* ACTION BUTTONS */}
                    <div className="blog-actions-container">
                        <div className="left-actions">
                            {user &&
                                (user.role === "admin" ||
                                    user.id === blog.author?._id) && (
                                    <>
                                        <Link
                                            to={`/blogs/edit/${blog._id}`}
                                            className="btn edit"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={handleDelete}
                                            className="btn delete"
                                        >
                                            Delete
                                        </button>
                                    </>
                                )}
                        </div>

                        <div className="right-actions">
                            <Link to="/blogs" className="btn">
                                Back to Blogs
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogDetails;
