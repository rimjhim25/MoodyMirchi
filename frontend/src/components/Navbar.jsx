import useAuth from "../hooks/useAuth";
import getAuthRedirect from "../utils/getAuthRedirect";

import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
    const {
        user,
        isAuthenticated,
        isInitializing
    } = useAuth();

    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <header className="navbar-wrapper">

            <div className="announcement-bar">
                ✦ REAL SKIN. ZERO SHAME. EXTRA SPICE. ✦
            </div>

            <nav className="navbar">

                <Link to="/" className="navbar-logo"
                    onClick={closeMenu}>
                    moody<span>mirchi.</span>
                </Link>

                <div
                    id="navbar-links"
                    className={`navbar-links ${isOpen ? "active" : ""}`}
                >
                    <Link to="/" onClick={closeMenu}>
                        Home
                    </Link>

                    <a href="#about" onClick={closeMenu}>
                        Our Story
                    </a>

                    <a href="#features" onClick={closeMenu}>
                        Features
                    </a>

                    <Link to="/register"
                        className="navbar-cta mobile-cta"
                        onClick={closeMenu}>
                        Get Glowing
                        <ArrowUpRight size={18} />
                    </Link>
                </div>

                <Link to="/register"
                    className="navbar-cta desktop-cta">
                    Get Glowing
                    <ArrowUpRight size={18} />
                </Link>

                <button
                    className="menu-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    aria-controls="navbar-links"
                >
                    {isInitializing
                        ? "Please wait..."
                        : isAuthenticated
                            ? "My Skin Era"
                            : "Get Glowing"
                    }
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

            </nav>

        </header>
    );
};

export default Navbar;
