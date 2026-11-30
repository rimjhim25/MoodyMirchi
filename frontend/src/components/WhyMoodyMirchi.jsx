
import { motion } from "framer-motion";
import {
    Minus,
    CheckCircle2,
    Heart,
    Sparkles
} from "lucide-react";
import "./WhyMoodyMirchi.css";

const comparisons = [
    {
        usual: "One-size-fits-all routines",
        moody: "Personalized skin routines"
    },
    {
        usual: "Fixed skincare schedules",
        moody: "Adaptive skincare guidance"
    },
    {
        usual: "Trend-based product choices",
        moody: "Ingredient-aware product discovery"
    },
    {
        usual: "Focus on flawless skin",
        moody: "Progress over perfection"
    },
    {
        usual: "Isolated skin concerns",
        moody: "Hormone-aware skin insights"
    }
];

const WhyMoodyMirchi = () => {

    return (
        <section
            className="why-section"
            id="why-moodymirchi"
        >

            <div className="why-container">

                {/* Section Header */}

                <motion.div
                    className="why-header"
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >

                    <h2>
                        Because your skin
                        <span>doesn't follow a script.</span>
                    </h2>

                    <p>
                        Your skincare shouldn't have to either.
                        We're bringing a little more understanding,
                        personalization and self-love to your
                        everyday skincare journey.
                    </p>

                </motion.div>

                {/* Comparison Section */}

                <div className="why-comparison">

                    <motion.div
                        className="why-column why-usual"
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >

                        <span className="why-column-label">
                            THE TRADITIONAL APPROACH
                        </span>

                        <h3>The usual way.</h3>

                        <ul className="why-list">

                            {comparisons.map((item) => (
                                <li key={item.usual}>
                                    <Minus
                                        size={22}
                                        aria-hidden="true"
                                    />
                                    <span>{item.usual}</span>
                                </li>
                            ))}

                        </ul>

                    </motion.div>

                    <motion.div
                        className="why-column why-moody"
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            duration: 0.6,
                            delay: 0.1
                        }}
                    >

                        <div className="why-column-top">

                            <span className="why-column-label">
                                A LITTLE EXTRA SPICE
                            </span>

                            <Sparkles
                                size={25}
                                aria-hidden="true"
                            />

                        </div>

                        <h3>The MoodyMirchi way.</h3>

                        <ul className="why-list">

                            {comparisons.map((item) => (
                                <li key={item.moody}>
                                    <CheckCircle2
                                        size={22}
                                        aria-hidden="true"
                                    />
                                    <span>{item.moody}</span>
                                </li>
                            ))}

                        </ul>

                    </motion.div>

                </div>

                {/* Brand Statement */}

                <motion.div
                    className="why-statement"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >

                    <div className="why-heart">
                        <Heart
                            size={30}
                            strokeWidth={1.5}
                            aria-hidden="true"
                        />
                    </div>

                    <div className="why-statement-text">

                        <h3>
                            Real skin deserves real understanding.
                        </h3>

                        <p>
                            Designed with PCOS and PCOD in mind.
                            Built around you, not beauty standards.
                        </p>

                    </div>

                    <span
                        className="why-decoration"
                        aria-hidden="true"
                    >
                        ✳
                    </span>

                </motion.div>

            </div>

        </section>
    );
};

export default WhyMoodyMirchi;
