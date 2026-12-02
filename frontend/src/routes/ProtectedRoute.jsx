
import { Navigate, Outlet } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import AuthLoader from "../components/AuthLoader";

const ProtectedRoute = () => {

    const {
        isAuthenticated,
        isInitializing,
        sessionError,
        restoreSession
    } = useAuth();

    // Wait until session verification completes
    if (isInitializing) {
        return <AuthLoader />;
    }

    // Handle session verification failure
    if (sessionError) {
        return (
            <AuthLoader
                error={sessionError}
                onRetry={restoreSession}
            />
        );
    }

    // Redirect unauthenticated users
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Allow authenticated users
    return <Outlet />;
};

export default ProtectedRoute;
