import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";

import {
    getUsers,
    deleteUser,
    changeUserRole,
} from "../../services/userService";

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [count, setCount] = useState(0);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await getUsers();
            setUsers(res.users);
            setCount(res.count);
        } catch (err) {
            console.error(err);
            setUsers([]);
            setCount(0);
        }
    };

    const handleDelete = async (id) => {
        await deleteUser(id);
        fetchUsers();
    };

    const handleRoleChange = async (id, role) => {
        await changeUserRole(id, role);
        fetchUsers();
    };

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1">
                <Navbar />
                <div className="p-6">
                    <h2 className="text-2xl font-bold mb-6">User Management</h2>
                    <span className="text-sm text-gray-600">
                        Total Users: {count}
                    </span>
                    <div className="overflow-x-auto">
                        <table className="min-w-full border border-gray-200 rounded-lg">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="px-4 py-2 text-left">Name</th>
                                    <th className="px-4 py-2 text-left">Email</th>
                                    <th className="px-4 py-2 text-left">Role</th>
                                    <th className="px-4 py-2 text-center">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {users.length > 0 ? (
                                    users.map((user) => (
                                        <tr
                                            key={user._id}
                                            className="border-t hover:bg-gray-50"
                                        >
                                            <td className="px-4 py-2">{user.name}</td>
                                            <td className="px-4 py-2">{user.email}</td>

                                            <td className="px-4 py-2">
                                                <span
                                                    className={`px-2 py-1 text-xs rounded-full
                                            ${user.role === "admin"
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-blue-100 text-blue-700"
                                                        }`}
                                                >
                                                    {user.role}
                                                </span>
                                            </td>

                                            <td className="px-4 py-2 text-center space-x-2">
                                                <button
                                                    onClick={() =>
                                                        handleDelete(user._id)
                                                    }
                                                    className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                                                >
                                                    Delete
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        handleRoleChange(
                                                            user._id,
                                                            user.role === "user"
                                                                ? "admin"
                                                                : "user"
                                                        )
                                                    }
                                                    className="bg-indigo-500 text-white px-3 py-1 rounded text-sm"
                                                >
                                                    Change Role
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="4"
                                            className="text-center py-4 text-gray-500"
                                        >
                                            No users found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserList;
