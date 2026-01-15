import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getLogs } from "../services/logService";

const Logs = () => {
    const [logs, setLogs] = useState([]);
    const [count, setCount] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const limit = 10;

    useEffect(() => {
        fetchLogs(currentPage);
    }, [currentPage]);

    const fetchLogs = async (page) => {
        try {
            const res = await getLogs(page, limit);
            setLogs(res.logs);
            setCount(res.count);
            setTotalPages(res.totalPages);
        } catch (err) {
            console.error(err);
            setLogs([]);
        }
    };

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1">
                <Navbar />

                <div className="p-6">
                    <h2 className="text-2xl font-bold mb-2">Logs</h2>
                    <p className="text-sm text-gray-600 mb-4">
                        Total Logs: {count}
                    </p>

                    <div className="overflow-x-auto">
                        <table className="min-w-full border border-gray-200 rounded-lg">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-4 py-2">S No</th>
                                    <th className="px-4 py-2">User</th>
                                    <th className="px-4 py-2">Action</th>
                                    <th className="px-4 py-2">Description</th>
                                    <th className="px-4 py-2">Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {logs.length > 0 ? (
                                    logs.map((log, index) => (
                                        <tr key={log._id} className="border-t hover:bg-gray-50">
                                            <td className="px-4 py-2 text-center">
                                                {(currentPage - 1) * limit + index + 1}
                                            </td>
                                            <td className="px-4 py-2 text-center">
                                                {log.user?.name || "N/A"}
                                            </td>
                                            <td className="px-4 py-2 text-center">
                                                {log.action}
                                            </td>
                                            <td className="px-4 py-2 text-center">
                                                {log.description}
                                            </td>
                                            <td className="px-4 py-2 text-center">
                                                {log.createdAt &&
                                                    new Date(log.createdAt).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-4 text-gray-500">
                                            No Logs Found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex justify-center gap-2 mt-6">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => setCurrentPage(currentPage - 1)}
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Prev
                        </button>

                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setCurrentPage(i + 1)}
                                className={`px-3 py-1 border rounded ${currentPage === i + 1
                                        ? "bg-blue-500 text-white"
                                        : ""
                                    }`}
                            >
                                {i + 1}
                            </button>
                        ))}

                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => setCurrentPage(currentPage + 1)}
                            className="px-3 py-1 border rounded disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Logs;
