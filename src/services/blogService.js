import API from "../api/axios";

/* ======================
   GET ALL BLOGS
====================== */
export const getBlogs = async () => {
    const res = await API.get('/blogs');
    return res.data;
};

/* ======================
   GET SINGLE BLOG
====================== */
export const getBlog = async (id) => {
    if (!id) throw new Error('Blog ID is required');

    const res = await API.get(`/blogs/${id}`);
    return res.data;
};

/* ======================
   CREATE BLOG
====================== */
export const createBlog = async (blogData) => {
    if (!blogData) throw new Error('Blog data is required');

    const res = await API.post('/blogs', blogData);
    return res.data;
};

/* ======================
   UPDATE BLOG
====================== */
export const updateBlog = async (id, blogData) => {
    if (!id || !blogData) throw new Error('ID and data required');

    const res = await API.put(`/blogs/${id}`, blogData);
    return res.data;
};

/* ======================
   DELETE BLOG
====================== */
export const deleteBlog = async (id) => {
    if (!id) throw new Error('Blog ID required');

    const res = await API.delete(`/blogs/${id}`);
    return res.data;
};
