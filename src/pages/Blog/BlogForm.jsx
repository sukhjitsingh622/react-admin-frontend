import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../../api/axios";
import "../../css/Blog.css";

const CreateBlog = () => {
    
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        content: "",
        image: "",
    });

    const [loading, setLoading] = useState(true);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.put(`/blogs/create`, form);
            navigate('/blogs');
        } catch {
            alert("Failed to update blog");
        }
    };

    if (loading) return <p className="blog-container">Loading...</p>;

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1">
                <Navbar />
                <div className="blog-form-container">
                    <h1>Edit Blog</h1>

                    <form onSubmit={handleSubmit} className="blog-form">
                        <div className="form-group">
                            <label>Title</label>
                            <input
                                type="text"
                                name="title"
                                placeholder="Enter Blog Name"
                                value=""
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Image URL</label>
                            <input
                                type="text"
                                name="image"
                                placeholder="Enter Image URL"
                                value=""
                            />
                        </div>

                        <div className="form-group">
                            <label>Content</label>
                            <textarea
                                name="content"
                                placeholder="Enter Blog Content"
                                value=""
                                required
                            />
                        </div>

                        <div className="blog-actions-container">
                            <div className="left-actions">
                                <button type="submit" className="btn edit">
                                    Create Blog
                                </button>
                            </div>

                            <div className="right-actions">
                                <button
                                    type="button"
                                    className="btn"
                                    onClick={() => navigate(-1)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateBlog;
