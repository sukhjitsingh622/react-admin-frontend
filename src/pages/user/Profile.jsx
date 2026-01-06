import { useEffect, useState } from "react";
import Sidebar from '../../components/Sidebar';
import Navbar from "../../components/Navbar";
import { getProfile, updateProfile } from "../../services/profileService";

const Profile = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await getProfile();
            setProfile(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await updateProfile({
            name: profile.name,
            avatar: profile.avatar
        });
        setEditing(false);
        fetchProfile();
    };

    if (loading) return <p className="text-center mt-10">Loading...</p>;

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1">
                <Navbar />
                <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow rounded-lg">
                    <div className="flex items-center gap-6">
                        <img
                            src={profile.avatar || "https://via.placeholder.com/100"}
                            alt="avatar"
                            className="w-24 h-24 rounded-full border"
                        />

                        <div>
                            <h2 className="text-2xl font-semibold">{profile.name}</h2>
                            <p className="text-gray-500">{profile.email}</p>
                            <p className="text-sm mt-1">
                                Role: <span className="font-medium">{profile.role}</span>
                            </p>
                        </div>
                    </div>

                    <hr className="my-6" />

                    {!editing ? (
                        <button
                            onClick={() => setEditing(true)}
                            className="px-4 py-2 bg-blue-600 text-white rounded"
                        >
                            Edit Profile
                        </button>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={profile.name}
                                    onChange={handleChange}
                                    className="w-full border px-3 py-2 rounded"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium">Avatar URL</label>
                                <input
                                    type="text"
                                    name="avatar"
                                    value={profile?.avatar}
                                    onChange={handleChange}
                                    className="w-full border px-3 py-2 rounded"
                                />
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-green-600 text-white rounded"
                                >
                                    Save
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setEditing(false)}
                                    className="px-4 py-2 bg-gray-400 text-white rounded"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;