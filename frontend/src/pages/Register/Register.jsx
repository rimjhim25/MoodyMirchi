import useAuth from "../../hooks/useAuth";
import getApiError from "../../utils/getApiError";

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
    UserRound,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    ArrowUpRight,
    Sparkles,
    Check,
    CircleAlert,
    LoaderCircle
} from "lucide-react";

import "./Register.css";

const Register = () => {

    const { register } = useAuth();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [isLoading, setIsLoading] = useState(false);
    const [apiError, setApiError] = useState("");

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
            ...(name === "password"
                ? { confirmPassword: "" }
                : {})
        }));

        setApiError("");
    };

    // Password strength indicator
    const passwordRules = [
        {
            label: "At least 8 characters",
            valid: formData.password.length >= 8
        },
        {
            label: "Uppercase and lowercase letters",
            valid:
                /[A-Z]/.test(formData.password) &&
                /[a-z]/.test(formData.password)
        },
        {
            label: "Contains a number",
            valid: /\d/.test(formData.password)
        },
        {
            label: "Contains a special character",
            valid: /[^A-Za-z0-9\s]/.test(formData.password)
        }
    ];

    const passwordScore = passwordRules.filter(
        (rule) => rule.valid
    ).length;

    const strengthLabels = [
        "Very weak",
        "Weak",
        "Fair",
        "Good",
        "Strong"
    ];

    // Validate registration form
    const validateForm = () => {

        const newErrors = {};

        const name = formData.name.trim();
        const email = formData.email.trim();

        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name) {
            newErrors.name = "Please enter your name.";
        } else if (name.length < 2 || name.length > 100) {
            newErrors.name =
                "Name must contain 2 to 100 characters.";
        }

        if (!email) {
            newErrors.email = "Please enter your email.";
        } else if (
            !emailRegex.test(email) ||
            email.length > 254
        ) {
            newErrors.email =
                "Please enter a valid email address.";
        }

        if (formData.password.length < 8) {
            newErrors.password =
                "Password must contain at least 8 characters.";
        } else if (
            new TextEncoder().encode(formData.password).length > 72
        ) {
            newErrors.password =
                "Password exceeds the supported length.";
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword =
                "Please confirm your password.";
        } else if (
            formData.password !== formData.confirmPassword
        ) {
            newErrors.confirmPassword =
                "Your passwords do not match.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Register through Auth Context
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isLoading) return;

        setApiError("");
        if (!validateForm()) return;

        try {
            setIsLoading(true);

            await register({
                name: formData.name.trim(),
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
        <section className="register-page">

            <div className="register-container">

                {/* LEFT BRAND PANEL */}

                <motion.div
                    className="register-brand-panel"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >

                    <div className="register-brand-content">

                        <div className="register-eyebrow">
                            <Sparkles size={16} />
                            THE GOOD SKIN CLUB
                        </div>

                        <h1>
                            Good skin energy
                            <span> starts here.</span>
                        </h1>

                        <p>
                            A little less perfection.
                            A whole lot more self-love.
                        </p>

                    </div>

                    {/* CSS PRODUCT ILLUSTRATION */}

                    <div
                        className="register-art"
                        aria-hidden="true"
                    >

                        <div className="register-art-oval" />

                        <Sparkles
                            className="register-sparkle sparkle-top"
                            size={42}
                        />

                        <Sparkles
                            className="register-sparkle sparkle-bottom"
                            size={30}
                        />

                        <motion.div
                            className="register-bottle"
                            animate={{ y: [0, -10, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >

                            <div className="register-bottle-cap" />

                            <div className="register-bottle-body">

                                <div className="register-bottle-label">

                                    <div className="register-bottle-logo">
                                        moody
                                        <span>mirchi.</span>
                                    </div>

                                    <div className="register-bottle-line" />

                                    <small>GOOD SKIN ENERGY</small>

                                    <p>
                                        A little extra self-love.
                                    </p>

                                </div>

                            </div>

                        </motion.div>

                        <div className="register-round-sticker">
                            <span>100% REAL</span>
                            <strong>SKIN</strong>
                            <span>ENERGY ✳</span>
                        </div>

                    </div>

                    <div className="register-brand-bottom">

                        <div className="register-quote-sticker">
                            BREAKOUTS DON'T
                            <strong> BREAK BADDIES.</strong>
                        </div>

                        <span className="register-edition">
                            MM / VOL. 01
                        </span>

                    </div>

                </motion.div>

                {/* RIGHT REGISTRATION FORM */}

                <motion.div
                    className="register-form-panel"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.5,
                        delay: 0.15
                    }}
                >

                    <div className="register-form-wrapper">

                        <div className="register-form-heading">

                            <h2>
                                Hey, glowing
                                <span> human!</span>
                            </h2>

                            <p>
                                Create your account and meet
                                your skin on its own terms.
                            </p>

                        </div>

                        <form
                            className="register-form"
                            onSubmit={handleSubmit}
                            noValidate
                            aria-busy={isLoading}
                        >

                            {/* FULL NAME */}

                            <div className="register-field">

                                <label htmlFor="name">
                                    Full name
                                </label>

                                <div className={
                                    `register-input-wrapper ${errors.name ? "has-error" : ""
                                    }`
                                }>

                                    <UserRound size={19} />

                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        placeholder="Your beautiful name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        autoComplete="name"
                                        required
                                        aria-invalid={Boolean(errors.name)}
                                        aria-describedby={
                                            errors.name ? "name-error" : undefined
                                        }
                                        disabled={isLoading}
                                    />

                                </div>

                                {errors.name && (
                                    <p
                                        className="register-error"
                                        id="name-error"
                                        role="alert"
                                    >
                                        <CircleAlert size={13} />
                                        {errors.name}
                                    </p>
                                )}

                            </div>

                            {/* EMAIL */}

                            <div className="register-field">

                                <label htmlFor="email">
                                    Email address
                                </label>

                                <div className={
                                    `register-input-wrapper ${errors.email ? "has-error" : ""
                                    }`
                                }>

                                    <Mail size={19} />

                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="email"
                                        required
                                        aria-invalid={Boolean(errors.email)}
                                        aria-describedby={
                                            errors.email ? "email-error" : undefined
                                        }
                                        disabled={isLoading}
                                    />

                                </div>

                                {errors.email && (
                                    <p
                                        className="register-error"
                                        id="email-error"
                                        role="alert"
                                    >
                                        <CircleAlert size={13} />
                                        {errors.email}
                                    </p>
                                )}

                            </div>

                            {/* PASSWORD */}

                            <div className="register-field">

                                <label htmlFor="password">
                                    Password
                                </label>

                                <div className={
                                    `register-input-wrapper ${errors.password ? "has-error" : ""
                                    }`
                                }>

                                    <LockKeyhole size={19} />

                                    <input
                                        id="password"
                                        name="password"
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="At least 8 characters"
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="new-password"
                                        required
                                        aria-invalid={Boolean(errors.password)}
                                        aria-describedby={
                                            errors.password
                                                ? "password-error"
                                                : undefined
                                        }
                                        disabled={isLoading}
                                    />

                                    <button
                                        type="button"
                                        className="register-password-toggle"
                                        disabled={isLoading}
                                        onClick={() =>
                                            setShowPassword((prev) => !prev)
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
                                        className="register-error"
                                        id="password-error"
                                        role="alert"
                                    >
                                        <CircleAlert size={13} />
                                        {errors.password}
                                    </p>
                                )}

                                {/* PASSWORD STRENGTH */}

                                {formData.password && (

                                    <div className="register-strength">

                                        <div className="strength-heading">
                                            <span>Password strength</span>

                                            <strong>
                                                {strengthLabels[passwordScore]}
                                            </strong>
                                        </div>

                                        <div
                                            className={
                                                `strength-bars score-${passwordScore}`
                                            }
                                            aria-hidden="true"
                                        >
                                            {[1, 2, 3, 4].map((level) => (
                                                <span
                                                    key={level}
                                                    className={
                                                        level <= passwordScore
                                                            ? "active"
                                                            : ""
                                                    }
                                                />
                                            ))}
                                        </div>

                                        <div className="strength-rules">

                                            {passwordRules.map((rule) => (
                                                <div
                                                    key={rule.label}
                                                    className={
                                                        `strength-rule ${rule.valid
                                                            ? "valid"
                                                            : ""
                                                        }`
                                                    }
                                                >
                                                    <Check size={12} />
                                                    {rule.label}
                                                </div>
                                            ))}

                                        </div>

                                    </div>

                                )}

                            </div>

                            {/* CONFIRM PASSWORD */}

                            <div className="register-field">

                                <label htmlFor="confirmPassword">
                                    Confirm password
                                </label>

                                <div className={
                                    `register-input-wrapper ${errors.confirmPassword
                                        ? "has-error"
                                        : ""
                                    }`
                                }>

                                    <LockKeyhole size={19} />

                                    <input
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Repeat your password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        autoComplete="new-password"
                                        required
                                        aria-invalid={
                                            Boolean(errors.confirmPassword)
                                        }
                                        aria-describedby={
                                            errors.confirmPassword
                                                ? "confirm-error"
                                                : undefined
                                        }
                                        disabled={isLoading}
                                    />

                                    <button
                                        type="button"
                                        className="register-password-toggle"
                                        disabled={isLoading}
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                (prev) => !prev
                                            )
                                        }
                                        aria-label={
                                            showConfirmPassword
                                                ? "Hide confirmed password"
                                                : "Show confirmed password"
                                        }
                                    >
                                        {showConfirmPassword
                                            ? <EyeOff size={19} />
                                            : <Eye size={19} />
                                        }
                                    </button>

                                </div>

                                {errors.confirmPassword && (
                                    <p
                                        className="register-error"
                                        id="confirm-error"
                                        role="alert"
                                    >
                                        <CircleAlert size={13} />
                                        {errors.confirmPassword}
                                    </p>
                                )}

                            </div>

                            {/* BACKEND ERROR MESSAGE */}

                            {apiError && (
                                <div className="register-api-error" role="alert">
                                    <CircleAlert size={19} />
                                    <p>{apiError}</p>
                                </div>
                            )}

                            {/* SUBMIT BUTTON */}

                            <motion.button
                                type="submit"
                                className="register-submit-btn"
                                disabled={isLoading}
                                whileHover={isLoading ? {} : { y: -2 }}
                                whileTap={isLoading ? {} : { scale: 0.98 }}
                            >
                                {isLoading ? (
                                    <>
                                        Creating Your Account...
                                        <LoaderCircle
                                            size={21}
                                            className="auth-spinner"
                                            aria-hidden="true"
                                        />
                                    </>
                                ) : (
                                    <>
                                        Create My Account
                                        <ArrowUpRight size={21} />
                                    </>
                                )}
                            </motion.button>

                        </form>

                        <p className="register-login-link">
                            Already part of the club?{" "}
                            <Link to="/login">
                                Log in
                                <ArrowUpRight size={14} />
                            </Link>
                        </p>

                        <div className="register-bottom-note">
                            <Sparkles size={15} />
                            Real skin. Real moods. Real you.
                        </div>

                    </div>

                </motion.div>

            </div>

        </section>
    );
};

export default Register;
