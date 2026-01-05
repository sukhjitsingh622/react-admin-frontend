import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import "../../css/Blog.css";

const CreateBlog = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        content: "",
        image: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post("/blogs", form);
            navigate("/blogs");
        } catch {
            alert("Failed to create blog");
        }
    };

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                <Navbar />
                <main className="flex-1">
                    <div className="blog-form-container">
                        <h1 className="pb-10">Create Blog</h1>

                        <form onSubmit={handleSubmit} className="blog-form">
                            <div className="form-group">
                                <label>Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    placeholder="Enter Blog Name"
                                    value={form.title}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Image URL</label>
                                <input
                                    type="text"
                                    name="image"
                                    placeholder="Enter Image URL"
                                    value={form.image}
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="form-group">
                                <label>Content</label>
                                <textarea
                                    name="content"
                                    placeholder="Enter Blog Content"
                                    value={form.content}
                                    onChange={handleChange}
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
                </main>
            </div>
        </div>
    );
};

export default CreateBlog;
