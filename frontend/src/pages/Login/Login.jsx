import useAuth from "../../hooks/useAuth";
import getApiError from "../../utils/getApiError";

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowUpRight,
    Sparkles,
    CircleAlert,
    Check,
    LoaderCircle
} from "lucide-react";

import "./Login.css";

const Login = () => {
    const { login } = useAuth();

    const reduceMotion = useReducedMotion();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [apiError, setApiError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: ""
        }));

        setApiError("");
        setSuccessMessage("");
    };

    // Validate login form
    const validateForm = () => {

        const newErrors = {};

        const email = formData.email.trim();

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!email) {
            newErrors.email = "Please enter your email.";
        } else if (
            !emailRegex.test(email) ||
            email.length > 254
        ) {
            newErrors.email =
                "Please enter a valid email address.";
        }

        if (!formData.password) {
            newErrors.password =
                "Please enter your password.";
        } else if (
            new TextEncoder().encode(formData.password).length > 72
        ) {
            newErrors.password =
                "Password exceeds the supported length.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Temporary submission handler


    const handleSubmit = async (e) => {

        e.preventDefault();

        if (isLoading) {
            return;
        }

        setApiError("");

        if (!validateForm()) {
            return;
        }

        try {

            setIsLoading(true);

            await login({
                email: formData.email.trim().toLowerCase(),
                password: formData.password
            });

        } catch (error) {

            setApiError(getApiError(error));

        } finally {

            setIsLoading(false);
        }
    };


    return (
        <section className="login-page">

            <div className="login-container">

                {/* LEFT FORM PANEL */}

                <motion.div
                    className="login-form-panel"
                    initial={{
                        opacity: 0,
                        x: reduceMotion ? 0 : -20
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >

                    <div className="login-form-wrapper">

                        <div className="login-form-heading">

                            <h1>
                                Hey,
                                <span> you again!</span>
                            </h1>

                            <p>
                                Your skin missed you.
                                Let's pick up where we left off.
                            </p>

                        </div>

                        <form
                            className="login-form"
                            onSubmit={handleSubmit}
                            noValidate
                            aria-busy={isLoading}
                        >

                            {/* EMAIL FIELD */}

                            <div className="login-field">

                                <label htmlFor="login-email">
                                    Email address
                                </label>

                                <div className={
                                    `login-input-wrapper ${errors.email ? "has-error" : ""
                                    }`
                                }>

                                    <Mail size={19} />

                                    <input
                                        id="login-email"
                                        name="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="email"
                                        required
                                        aria-invalid={
                                            Boolean(errors.email)
                                        }
                                        aria-describedby={
                                            errors.email
                                                ? "login-email-error"
                                                : undefined
                                        }
                                        disabled={isLoading}
                                    />

                                </div>

                                {errors.email && (
                                    <p
                                        className="login-error"
                                        id="login-email-error"
                                        role="alert"
                                    >
                                        <CircleAlert size={13} />
                                        {errors.email}
                                    </p>
                                )}

                            </div>

                            {/* PASSWORD FIELD */}

                            <div className="login-field">

                                <label htmlFor="login-password">
                                    Password
                                </label>

                                <div className={
                                    `login-input-wrapper ${errors.password
                                        ? "has-error"
                                        : ""
                                    }`
                                }>

                                    <LockKeyhole size={19} />

                                    <input
                                        id="login-password"
                                        name="password"
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="current-password"
                                        required
                                        aria-invalid={
                                            Boolean(errors.password)
                                        }
                                        aria-describedby={
                                            errors.password
                                                ? "login-password-error"
                                                : undefined
                                        }
                                        disabled={isLoading}
                                    />

                                    <button
                                        type="button"
                                        className="login-password-toggle"
                                        onClick={() =>
                                            setShowPassword(
                                                (prev) => !prev
                                            )
                                        }
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                    >
                                        {showPassword
                                            ? <EyeOff size={19} />
                                            : <Eye size={19} />
                                        }
                                    </button>

                                </div>

                                {errors.password && (
                                    <p
                                        className="login-error"
                                        id="login-password-error"
                                        role="alert"
                                    >
                                        <CircleAlert size={13} />
                                        {errors.password}
                                    </p>
                                )}

                            </div>

                            {/* LOGIN BUTTON */}


                            {/* BACKEND ERROR MESSAGE */}

                            {apiError && (
                                <div className="login-api-error" role="alert">
                                    <CircleAlert size={19} />
                                    <p>{apiError}</p>
                                </div>
                            )}

                            {/* LOGIN BUTTON */}

                            <motion.button
                                type="submit"
                                className="login-submit-btn"
                                disabled={isLoading}
                                whileHover={
                                    reduceMotion || isLoading
                                        ? {}
                                        : { y: -2 }
                                }
                                whileTap={
                                    reduceMotion || isLoading
                                        ? {}
                                        : { scale: 0.98 }
                                }
                            >
                                {isLoading ? (
                                    <>
                                        Getting You Glowing...
                                        <LoaderCircle
                                            size={21}
                                            className="auth-spinner"
                                        />
                                    </>
                                ) : (
                                    <>
                                        Let's Get Glowing
                                        <ArrowUpRight size={21} />
                                    </>
                                )}
                            </motion.button>

                            {/* SUCCESS MESSAGE */}

                            {successMessage && (
                                <div
                                    className="login-preview-success"
                                    role="status"
                                >
                                    <Check size={19} />
                                    <p>
                                        {successMessage}
                                        <br />
                                        You're officially back in your skin era.
                                    </p>
                                </div>
                            )}


                        </form>

                        <p className="login-register-link">
                            New around here?{" "}
                            <Link to="/register">
                                Join the club
                                <ArrowUpRight size={14} />
                            </Link>
                        </p>

                        <div className="login-bottom-note">
                            <Sparkles size={16} />
                            Progress, not perfection.
                        </div>

                    </div>

                </motion.div>

                {/* RIGHT BRAND PANEL */}

                <motion.div
                    className="login-brand-panel"
                    initial={{
                        opacity: 0,
                        x: reduceMotion ? 0 : 20
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                        duration: 0.6,
                        delay: 0.1
                    }}
                >

                    <div className="login-brand-content">

                        <div className="login-eyebrow">
                            <Sparkles size={16} />
                            THE GOOD SKIN CLUB
                        </div>

                        <h2>
                            Different day.
                            <br />
                            Different mood.
                            <span>Same you.</span>
                        </h2>

                        <p>
                            Good days, bad days, breakout days.
                            We make room for all of them.
                        </p>

                    </div>

                    {/* PRODUCT ILLUSTRATION */}

                    <div
                        className="login-art"
                        aria-hidden="true"
                    >

                        <div className="login-art-oval" />

                        <Sparkles
                            className="login-sparkle login-sparkle-top"
                            size={43}
                        />

                        <Sparkles
                            className="login-sparkle login-sparkle-bottom"
                            size={30}
                        />

                        {/* MOISTURIZER JAR */}

                        <motion.div
                            className="login-jar-float"
                            animate={
                                reduceMotion
                                    ? { y: 0 }
                                    : { y: [0, -9, 0] }
                            }
                            transition={{
                                duration: 4,
                                repeat: reduceMotion ? 0 : Infinity,
                                ease: "easeInOut"
                            }}
                        >

                            <div className="login-jar">

                                <div className="login-jar-cap" />

                                <div className="login-jar-body">

                                    <div className="login-jar-label">

                                        <div className="login-product-logo">
                                            moody
                                            <span>mirchi.</span>
                                        </div>

                                        <small>
                                            A LITTLE SELF-LOVE
                                        </small>

                                    </div>

                                </div>

                            </div>

                        </motion.div>

                        {/* SERUM BOTTLE */}

                        <motion.div
                            className="login-serum-float"
                            animate={
                                reduceMotion
                                    ? { y: 0 }
                                    : { y: [0, -12, 0] }
                            }
                            transition={{
                                duration: 4.5,
                                repeat: reduceMotion ? 0 : Infinity,
                                ease: "easeInOut",
                                delay: 0.4
                            }}
                        >

                            <div className="login-serum">

                                <div className="login-serum-cap" />

                                <div className="login-serum-body">

                                    <div className="login-serum-label">

                                        <div className="login-product-logo">
                                            moody
                                            <span>mirchi.</span>
                                        </div>

                                        <small>
                                            GOOD SKIN ENERGY
                                        </small>

                                    </div>

                                </div>

                            </div>

                        </motion.div>

                        <div className="login-art-sticker">
                            GLOW AT YOUR
                            <strong>OWN PACE.</strong>
                        </div>

                    </div>

                    <div className="login-brand-bottom">

                        <span>
                            REAL SKIN. ZERO SHAME.
                        </span>

                        <span>
                            MM / VOL. 02
                        </span>

                    </div>

                </motion.div>

            </div>

        </section>
    );
};

export default Login;