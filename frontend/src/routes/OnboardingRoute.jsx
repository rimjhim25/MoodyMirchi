
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const OnboardingRoute = ({
    requireOnboarded = true
}) => {

    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (requireOnboarded && !user.isOnboarded) {
        return <Navigate to="/onboarding" replace />;
    }

    if (!requireOnboarded && user.isOnboarded) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
};

export default OnboardingRoute;
