import API from "../api/axios"; // axios instance

export const getDashboardData = async () => {
    const res = await API.get("/dashboard");
    return res.data;
};
