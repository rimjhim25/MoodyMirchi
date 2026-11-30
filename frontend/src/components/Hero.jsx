
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDown, Sparkles } from "lucide-react";
import "./Hero.css";

const Hero = () => {

    const textAnimation = {
        hidden: { opacity: 0, y: 25 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 }
        }
    };

    return (
        <section className="hero-section">

            <div className="hero-container">

                {/* Left Section */}

                <motion.div
                    className="hero-content"
                    initial="hidden"
                    animate="visible"
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.15
                            }
                        }
                    }}
                >

                    <motion.div
                        className="hero-eyebrow"
                        variants={textAnimation}
                    >
                        <Sparkles size={16} />
                        SKINCARE THAT GETS YOU.
                    </motion.div>

                    <motion.h1
                        className="hero-heading"
                        variants={textAnimation}
                    >
                        Moody skin.
                        <span>Spicy energy.</span>
                    </motion.h1>

                    <motion.p
                        className="hero-description"
                        variants={textAnimation}
                    >
                        Your hormones have moods. Your skin has
                        opinions. Your skincare should keep up.
                        Meet your personalized skincare companion,
                        designed with PCOS and PCOD in mind.
                    </motion.p>

                    <motion.div
                        className="hero-actions"
                        variants={textAnimation}
                    >

                        <Link
                            to="/register"
                            className="hero-primary-btn"
                        >
                            Find Your Skin Era
                            <ArrowUpRight size={20} />
                        </Link>

                        <a
                            href="#features"
                            className="hero-secondary-btn"
                        >
                            Explore more
                            <ArrowDown size={17} />
                        </a>

                    </motion.div>

                    <motion.div
                        className="hero-note"
                        variants={textAnimation}
                    >
                        ✳ No perfect skin expectations here.
                    </motion.div>

                </motion.div>

                {/* Right Section */}

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    aria-hidden="true"
                >

                    <div className="hero-oval"></div>

                    <span className="hero-sparkle sparkle-one">
                        ✦
                    </span>

                    <span className="hero-sparkle sparkle-two">
                        ✳
                    </span>

                    <motion.div
                        className="product-wrapper"
                        animate={{ y: [0, -12, 0] }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >

                        <div className="product-bottle">

                            <div className="bottle-cap"></div>

                            <div className="bottle-body">

                                <div className="bottle-label">

                                    <h2>
                                        moody<span>mirchi.</span>
                                    </h2>

                                    <div className="bottle-divider"></div>

                                    <p>GOOD SKIN ENERGY</p>

                                    <small>
                                        A little extra self-love.
                                    </small>

                                </div>

                            </div>

                        </div>

                    </motion.div>

                    <div className="hero-sticker round-sticker">
                        <span>100%</span>
                        REAL SKIN
                        <br />
                        ENERGY
                    </div>

                    <div className="hero-sticker quote-sticker">
                        BREAKOUTS DON'T
                        <strong>BREAK BADDIES.</strong>
                    </div>

                </motion.div>

            </div>

            {/* Scrolling Marquee */}

            <div className="hero-marquee" aria-hidden="true">

                <div className="marquee-track">

                    {[0, 1].map((item) => (
                        <div className="marquee-group" key={item}>
                            <span>REAL SKIN</span>
                            <span>✦</span>
                            <span>REAL MOODS</span>
                            <span>✦</span>
                            <span>NO FILTERS</span>
                            <span>✦</span>
                            <span>ZERO SHAME</span>
                            <span>✦</span>
                            <span>EXTRA SPICE</span>
                            <span>✦</span>
                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
};

export default Hero;
