import { createContext, useContext, useState, useEffect } from "react";
import axiosClient from "../api/axiosClient";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(true);

    const getUser = async () => {``
        try {
            const res = await axiosClient.get("/api/auth/me");
            setUser(res.data.user);
            return res.data.user;
        } catch (err) {
            setError(err.response?.data?.message || "Failed to fetch user");
            setUser(null);
            return null;
        } finally {
            setLoading(false); 
        }
    };

    const login = async (email, password) => {
        try {
            await axiosClient.get("/sanctum/csrf-cookie");
            await axiosClient.post("/api/auth/login", { email, password }, { header : { "Accept" : "text/html"} });
            await getUser();
            return "success";
        } catch (err) {
            console.error("Login error :", err.response?.data);
            setError(err.response?.data?.message || "Login failed");
        }
    };

    const logout = async () => {
        try {
            const res = await axiosClient.post("/api/auth/logout", {}, {
                headers: { "Accept" : "text/html" }
            });
            console.log("Logout response:", res.data);
            setUser(null);
        } catch (err) {
            setError(err.response?.data?.message || "Logout failed");
        }
    };

    useEffect(() => {
        getUser();
    }, []);

    return (
        <AuthContext.Provider value={{ user, error, login, logout, getUser, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);