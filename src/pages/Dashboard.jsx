import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useAuth } from '../auth/AuthContext';

const Dashboard = () => {
    const { user } = useAuth();

    return (
        <div className="flex">
            <Sidebar />

            <div className="flex-1">
                <Navbar />

                <div className="p-6">
                    <h1 className="text-2xl font-bold mb-4">
                        Dashboard
                    </h1>

                    <div className="grid grid-cols-3 gap-4">
                        <div className="p-4 bg-gray-100 rounded">
                            <h3>Total Users</h3>
                            <p className="text-xl">—</p>
                        </div>

                        <div className="p-4 bg-gray-100 rounded">
                            <h3>Total Blogs</h3>
                            <p className="text-xl">—</p>
                        </div>

                        <div className="p-4 bg-gray-100 rounded">
                            <h3>Role</h3>
                            <p className="text-xl">{user?.role}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;