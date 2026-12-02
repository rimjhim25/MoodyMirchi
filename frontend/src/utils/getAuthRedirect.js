const getAuthRedirect = (user) => {

    return user?.isOnboarded
        ? "/dashboard"
        : "/onboarding";
};

export default getAuthRedirect;