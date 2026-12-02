
import { motion, useReducedMotion } from "framer-motion";

import {
    Sparkles,
    LoaderCircle,
    WifiOff,
    RefreshCw
} from "lucide-react";

import "./AuthLoader.css";

const AuthLoader = ({ error = "", onRetry }) => {

    const reduceMotion = useReducedMotion();

    return (
        <main
            className="auth-loading-page"
            aria-busy={!error}
        >

            <div className="auth-loading-content">

                <motion.div
                    className="auth-loading-icon"
                    animate={
                        reduceMotion || error
                            ? { y: 0 }
                            : { y: [0, -8, 0] }
                    }
                    transition={{
                        duration: 2,
                        repeat:
                            reduceMotion || error
                                ? 0
                                : Infinity
                    }}
                    aria-hidden="true"
                >
                    {error ? (
                        <WifiOff size={42} />
                    ) : (
                        <span className="auth-loading-mirchi">
                            🌶️
                        </span>
                    )}

                    <Sparkles
                        className="auth-loading-sparkle"
                        size={24}
                    />

                </motion.div>

                <h1>
                    moody<span>mirchi.</span>
                </h1>

                {error ? (
                    <>
                        <h2>A little hiccup.</h2>

                        <p role="alert">
                            {error}
                        </p>

                        <button
                            type="button"
                            className="auth-retry-btn"
                            onClick={onRetry}
                        >
                            Try Again
                            <RefreshCw size={17} />
                        </button>
                    </>
                ) : (
                    <>
                        <p role="status">
                            Getting your skin era ready...
                        </p>

                        <LoaderCircle
                            size={24}
                            className="auth-spinner"
                            aria-hidden="true"
                        />
                    </>
                )}

                <small>
                    REAL SKIN. REAL MOODS. REAL YOU.
                </small>

            </div>

        </main>
    );
};

export default AuthLoader;
