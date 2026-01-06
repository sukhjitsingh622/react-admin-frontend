import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../services/authService"; // or your service
import "../../css/Auth.css"; // same CSS / Tailwind setup

const Register = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await registerUser(form);
            alert("Registration successful! Please login.");
            navigate("/login");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    const buttonClasses =
        "w-full p-2 rounded text-white text-center font-semibold transition-colors";

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow w-96 flex flex-col gap-4"
            >
                <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

                {error && <p className="text-red-600 text-sm text-center">{error}</p>}

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />

                {/* Register Button */}
                <button
                    type="submit"
                    disabled={loading}
                    className={`${buttonClasses} bg-green-600 hover:bg-green-700`}
                >
                    {loading ? "Registering..." : "Register"}
                </button>

                {/* Login Button (Link styled like button) */}
                <Link
                    to="/login"
                    className={`${buttonClasses} bg-blue-600 hover:bg-blue-700`}
                >
                    Login
                </Link>
            </form>
        </div>
    );
};

export default Register;
