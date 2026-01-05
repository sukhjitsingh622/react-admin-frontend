import { createContext, useContext, useState, useEffect } from "react";
import API from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // 🔐 LOGIN
    const login = async (email, password) => {
        try {
            const res = await API.post(
                "/auth/login",
                { email, password }
            );

            if (!res?.data?.user) {
                throw new Error("Invalid login response");
            }

            setUser(res.data.user);
            return res.data;

        } catch (error) {
            if (error.response) {
                throw new Error(error.response.data?.message || "Login failed");
            } else if (error.request) {
                throw new Error("Server not responding");
            } else {
                throw new Error(error.message);
            }
        }
    };

    // 🚪 LOGOUT
    const logout = async () => {
        try {
            await API.post("/auth/logout", {}, { withCredentials: true });
        } catch { }
        setUser(null);
    };

    // 👤 LOAD USER FROM COOKIE
    const loadUser = async () => {
        try {
            const res = await API.get("/auth/me");
            setUser(res.data);
        } catch {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUser();
    }, []);

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

// ✅ Vite-safe hook
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
};