
import { useState } from "react";
import { LogOut, LoaderCircle } from "lucide-react";
import { motion } from "framer-motion";

import useAuth from "../hooks/useAuth";
import getApiError from "../utils/getApiError";

import "./LogoutButton.css";

const LogoutButton = () => {

    const auth = useAuth();

    console.log("Auth Context Keys:", Object.keys(auth));
    console.log("Logout type:", typeof auth.logout);

    const { logout, isLoggingOut } = auth;
    console.log("Logout type:", typeof logout);

    const [error, setError] = useState("");

    const handleLogout = async () => {

        setError("");

        try {

            await logout();

        } catch (error) {
            console.error("Logout Error: ", error);
            setError(getApiError(error));

        }
    };

    return (
        <div className="logout-wrapper">

            <motion.button
                type="button"
                className="logout-btn"
                onClick={handleLogout}
                disabled={isLoggingOut}
                whileHover={
                    isLoggingOut ? {} : { y: -2 }
                }
                whileTap={
                    isLoggingOut ? {} : { scale: 0.98 }
                }
            >

                {isLoggingOut ? (
                    <>
                        <LoaderCircle
                            size={17}
                            className="logout-spinner"
                        />
                        Logging out...
                    </>
                ) : (
                    <>
                        <LogOut size={17} />
                        Log out
                    </>
                )}

            </motion.button>

            {error && (
                <p className="logout-error" role="alert">
                    {error}
                </p>
            )}

        </div>
    );
};

export default LogoutButton;