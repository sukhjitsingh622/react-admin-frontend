import API from "../api/axios";

export const getLogs = async (page = 1, limit = 10) => {
    const res = await API.get(`/logs?page=${page}&limit=${limit}`);
    return res.data;
};