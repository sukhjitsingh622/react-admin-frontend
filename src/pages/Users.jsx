import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useAuth } from '../auth/AuthContext';

const Users = () => {
    const { user } = useAuth();

    return (
        <div className="flex">
            <Sidebar />

            <div className="flex-1">
                <Navbar />

                <div className="p-6">
                    <h1>Users</h1>
                </div>
            </div>
        </div>
    );
};

export default Users;