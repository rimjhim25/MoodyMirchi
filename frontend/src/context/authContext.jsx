
import {
    createContext,
    useState,
    useEffect,
    useCallback
} from "react";

import {
    registerUser,
    loginUser,
    getCurrentUser,
    logoutUser
} from "../services/authService";

import api from "../services/api";
import getApiError from "../utils/getApiError";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const [isInitializing, setIsInitializing] =
        useState(true);

    const [sessionError, setSessionError] =
        useState("");

    const [isLoggingOut, setIsLoggingOut] =
        useState(false);

    // Restore existing session
    const restoreSession = useCallback(async () => {

        setIsInitializing(true);
        setSessionError("");

        try {

            const data = await getCurrentUser();

            if (!data.success || !data.user) {
                throw new Error("Invalid session response");
            }

            setUser(data.user);

        } catch (error) {

            setUser(null);

            if (error.response?.status !== 401) {
                setSessionError(getApiError(error));
            }

        } finally {

            setIsInitializing(false);

        }

    }, []);

    useEffect(() => {

        restoreSession();

    }, [restoreSession]);

    // Handle expired or invalid sessions
    useEffect(() => {

        const interceptor = api.interceptors.response.use(

            (response) => response,

            (error) => {

                const status = error.response?.status;
                const url = error.config?.url;

                const publicAuthRequest = [
                    "/api/auth/login",
                    "/api/auth/register",
                    "/api/auth/logout"
                ].includes(url);

                if (
                    status === 401 &&
                    !publicAuthRequest
                ) {
                    setUser(null);
                    setSessionError("");
                }

                return Promise.reject(error);
            }
        );

        return () => {
            api.interceptors.response.eject(interceptor);
        };

    }, []);

    // Register
    const register = async (userData) => {

        const data = await registerUser(userData);

        if (!data.success || !data.user) {
            throw new Error("Registration failed");
        }

        setUser(data.user);
        setSessionError("");

        return data;
    };

    // Login
    const login = async (credentials) => {

        const data = await loginUser(credentials);

        if (!data.success || !data.user) {
            throw new Error("Login failed");
        }

        setUser(data.user);
        setSessionError("");

        return data;
    };

    // Logout
    const logout = async () => {

        if (isLoggingOut) return;

        try {

            setIsLoggingOut(true);

            const data = await logoutUser();

            if (!data.success) {
                throw new Error("Logout failed");
            }

            setUser(null);
            setSessionError("");

            return data;

        } finally {

            setIsLoggingOut(false);

        }
    };

    const value = {
        user,
        isAuthenticated: Boolean(user),
        isInitializing,
        isLoggingOut,
        sessionError,
        restoreSession,
        register,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};