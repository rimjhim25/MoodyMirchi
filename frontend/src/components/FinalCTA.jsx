
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    ArrowUpRight,
    Sparkles,
    Heart
} from "lucide-react";
import "./FinalCTA.css";

const FinalCTA = () => {
    return (
        <section className="final-cta-section">

            {/* Decorative Background */}

            <div
                className="cta-background-text"
                aria-hidden="true"
            >
                moody.
            </div>

            <Sparkles
                className="cta-sparkle cta-sparkle-one"
                size={65}
                strokeWidth={1}
                aria-hidden="true"
            />

            <Sparkles
                className="cta-sparkle cta-sparkle-two"
                size={45}
                strokeWidth={1}
                aria-hidden="true"
            />

            <div className="final-cta-container">

                {/* Section Label */}

                <div className="final-cta-header">

                    <span>
                        05 / YOUR NEXT SKIN ERA
                    </span>

                    <Sparkles
                        size={24}
                        aria-hidden="true"
                    />

                </div>

                {/* Main Content */}

                <motion.div
                    className="final-cta-content"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.7 }}
                >

                    <span className="cta-mini-label">
                        A LITTLE EXTRA SELF-LOVE
                    </span>

                    <h2>
                        Ready to make peace
                        <span>
                            with your moody skin?
                        </span>
                    </h2>

                    <p>
                        A little less guesswork.
                        A little more self-love.
                        A skincare journey that's actually yours.
                    </p>

                    <Link
                        to="/register"
                        className="final-cta-button"
                    >
                        Let's Get Glowing
                        <ArrowUpRight size={22} />
                    </Link>

                    <div className="final-cta-note">

                        <Heart
                            size={16}
                            aria-hidden="true"
                        />

                        <span>
                            No perfect skin required.
                        </span>

                    </div>

                </motion.div>

                {/* Bottom Brand Message */}

                <div className="final-cta-values">

                    <span>REAL SKIN</span>

                    <span aria-hidden="true">✦</span>

                    <span>REAL MOODS</span>

                    <span aria-hidden="true">✦</span>

                    <span>REAL YOU</span>

                </div>

            </div>

        </section>
    );
};

export default FinalCTA;
