import { useAuth } from '../auth/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <div className="w-full bg-white shadow p-4 flex justify-between">
            <h3>Welcome, {user?.name}</h3>
            <button
                onClick={logout}
                className="bg-red-500 text-white px-3 py-1 rounded"
            >
                Logout
            </button>
        </div>
    );
};

export default Navbar;