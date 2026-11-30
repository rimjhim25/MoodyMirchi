
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    ArrowUp,
    Heart,
    Sparkles
} from "lucide-react";
import "./Footer.css";

const exploreLinks = [
    { label: "Home", href: "/#home" },
    { label: "Our Story", href: "/#about" },
    { label: "Features", href: "/#features" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Why MoodyMirchi?", href: "/#why-moodymirchi" }
];

const Footer = () => {

    const currentYear = new Date().getFullYear();

    const scrollToTop = () => {
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "instant" : "smooth"
        });
    };

    return (
        <footer className="footer-section">

            <div className="footer-container">

                {/* Main Footer Content */}

                <div className="footer-main">

                    {/* Brand Information */}

                    <div className="footer-brand">

                        <Link
                            to="/"
                            className="footer-logo"
                        >
                            moody<span>mirchi.</span>
                        </Link>

                        <h3>Moody skin. Spicy energy.</h3>

                        <p>
                            A little more understanding.
                            A little less judgement.
                            Skincare that feels like you.
                        </p>

                        <div className="footer-brand-note">

                            <Heart
                                size={17}
                                aria-hidden="true"
                            />

                            <span>
                                Real skin. Zero shame.
                            </span>

                        </div>

                    </div>

                    {/* Explore Links */}

                    <nav
                        className="footer-links"
                        aria-label="Explore MoodyMirchi"
                    >

                        <h4>EXPLORE</h4>

                        {exploreLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                            >
                                {link.label}
                            </a>
                        ))}

                    </nav>

                    {/* Account Links */}

                    <nav
                        className="footer-links"
                        aria-label="Account navigation"
                    >

                        <h4>YOUR SKIN ERA</h4>

                        <Link to="/register">
                            Create Account
                            <ArrowUpRight size={15} />
                        </Link>

                        <Link to="/login">
                            Login
                        </Link>

                    </nav>

                    {/* Back To Top */}

                    <div className="footer-top-wrapper">

                        <button
                            type="button"
                            className="footer-top-button"
                            onClick={scrollToTop}
                            aria-label="Scroll back to top"
                        >
                            <ArrowUp size={24} />
                        </button>

                        <span>BACK TO TOP</span>

                    </div>

                </div>

                {/* Disclaimer */}

                <div className="footer-disclaimer">

                    <Sparkles
                        size={20}
                        aria-hidden="true"
                    />

                    <p>
                        MoodyMirchi provides educational skincare
                        guidance and is not a substitute for
                        professional medical advice, diagnosis
                        or treatment.
                    </p>

                </div>

                {/* Oversized Brand Typography */}

                <motion.div
                    className="footer-wordmark"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    aria-hidden="true"
                >
                    moody<span>mirchi.</span>
                </motion.div>

                {/* Copyright */}

                <div className="footer-bottom">

                    <p>
                        © {currentYear} MoodyMirchi.
                        All rights reserved.
                    </p>

                    <p>
                        Made with
                        <Heart
                            size={14}
                            aria-label="love"
                        />
                        and a little mirchi.
                    </p>

                </div>

            </div>

        </footer>
    );
};

export default Footer;
