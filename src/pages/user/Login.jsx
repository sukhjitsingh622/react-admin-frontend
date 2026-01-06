import { useState, useEffect } from "react";
import { useAuth } from "../../auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await login(email, password);
            navigate("/dashboard");
        } catch (err) {
            alert(err.message); // clean message
        }
    };
    const buttonClasses =
        "w-full p-2 rounded text-white text-center font-semibold transition-colors";

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow w-96"
            >
                <h2 className="text-2xl font-bold mb-4">Admin Login</h2>

                <input
                    className="w-full p-2 border mb-3"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    className="w-full p-2 border mb-3"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    type="submit"
                    className={`${buttonClasses} mb-5 bg-blue-600 hover:bg-blue-700`}
                >
                    Login
                </button>
                <button className={`${buttonClasses} bg-green-600 hover:bg-green-700`}>
                    <Link
                        to="/register"
                    >
                        Register
                    </Link>
                </button>
            </form>
        </div>
    );
};

export default Login;