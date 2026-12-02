
import { Outlet, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "./AuthLayout.css";

const AuthLayout = () => {
    return (
        <div className="auth-layout">

            <header className="auth-header">

                <Link to="/" className="auth-logo">
                    moody<span>mirchi.</span>
                </Link>

                <Link to="/" className="auth-back-link">
                    <ArrowLeft size={17} />
                    <span>Back to home</span>
                </Link>

            </header>

            <main className="auth-main">
                <Outlet />
            </main>

            <footer className="auth-footer">
                <p>
                    © {new Date().getFullYear()} MoodyMirchi
                </p>

                <p>
                    Made for real skin, real moods & real you.
                </p>
            </footer>

        </div>
    );
};

export default AuthLayout;
