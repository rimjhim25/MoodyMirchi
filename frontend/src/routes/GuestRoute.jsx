
import { Navigate, Outlet } from "react-router-dom";

import useAuth from "../hooks/useAuth";
import AuthLoader from "../components/AuthLoader";
import getAuthRedirect from "../utils/getAuthRedirect";

const GuestRoute = () => {

    const {
        user,
        isAuthenticated,
        isInitializing,
        sessionError,
        restoreSession
    } = useAuth();

    if (isInitializing) {
        return <AuthLoader />;
    }

    if (sessionError) {
        return (
            <AuthLoader
                error={sessionError}
                onRetry={restoreSession}
            />
        );
    }

    if (isAuthenticated) {
        return (
            <Navigate
                to={getAuthRedirect(user)}
                replace
            />
        );
    }

    return <Outlet />;
};

export default GuestRoute;
