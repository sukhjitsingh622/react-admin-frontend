import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const Sidebar = () => {
    const { user } = useAuth();

    return (
        <div className="w-64 h-screen bg-gray-900 text-white p-5">
            <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

            <nav className="flex flex-col gap-3">
                <Link to="/dashboard">Dashboard</Link>

                {user?.role === 'admin' && (
                    <>
                        <Link to="/users">Users</Link>
                        <Link to="/blogs">Blogs</Link>
                        <Link to="/logs">Logs</Link>
                    </>
                )}

                <Link to="/profile">Profile</Link>
            </nav>
        </div>
    );
};

export default Sidebar;