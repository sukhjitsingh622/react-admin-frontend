import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getDashboardData } from "../services/dashboardService";

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalLogs: 0,
        totalBlogs: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const res = await getDashboardData();
            setStats(res.data);
        } catch (error) {
            console.error("Dashboard fetch error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1">
                <Navbar />

                <div className="p-6">
                    <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

                    {loading ? (
                        <p className="text-gray-500">Loading dashboard data...</p>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                            {/* Users */}
                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-gray-600 text-sm">Total Users</h3>
                                <p className="text-3xl font-bold text-blue-600">
                                    {stats.totalUsers}
                                </p>
                            </div>

                            {/* Logs */}
                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-gray-600 text-sm">Total Logs</h3>
                                <p className="text-3xl font-bold text-green-600">
                                    {stats.totalLogs}
                                </p>
                            </div>

                            {/* Blogs */}
                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-gray-600 text-sm">Total Blogs</h3>
                                <p className="text-3xl font-bold text-purple-600">
                                    {stats.totalBlogs}
                                </p>
                            </div>

                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
