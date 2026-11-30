
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    ClipboardList,
    UserRoundPen,
    ChartNoAxesCombined,
    ArrowUpRight,
    ArrowRight,
    Sparkles
} from "lucide-react";
import "./HowItWorks.css";

const steps = [
    {
        id: 1,
        title: "Meet Your Skin.",
        description:
            "Tell us about your skin type, concerns, lifestyle and preferences. Every skin journey is different.",
        icon: UserRoundPen,
        theme: "cream"
    },
    {
        id: 2,
        title: "Find Your Routine.",
        description:
            "Discover personalized skincare routines, ingredient insights and products suited to your needs.",
        icon: ClipboardList,
        theme: "yellow"
    },
    {
        id: 3,
        title: "Grow With Your Skin.",
        description:
            "Check in daily, notice patterns and adapt your skincare routine as your skin changes.",
        icon: ChartNoAxesCombined,
        theme: "cream"
    }
];

const HowItWorks = () => {

    const stepVariants = {
        hidden: {
            opacity: 0,
            y: 30
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6
            }
        }
    };

    return (
        <section
            className="how-section"
            id="how-it-works"
        >

            <div className="how-container">

                {/* Section Heading */}

                <motion.div
                    className="how-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >

                    <h2>
                        Good skin energy.
                        <span>Three little steps.</span>
                    </h2>

                    <p>
                        No complicated routines.
                        No unnecessary guesswork.
                        Just skincare that understands you.
                    </p>

                </motion.div>

                {/* Three Steps */}

                <motion.ol
                    className="how-steps"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.18
                            }
                        }
                    }}
                >

                    {steps.map((step, index) => {

                        const Icon = step.icon;

                        return (
                            <motion.li
                                className="how-step"
                                key={step.id}
                                variants={stepVariants}
                            >

                                <div
                                    className={`how-illustration how-${step.theme}`}
                                    aria-hidden="true"
                                >

                                    <span className="how-number">
                                        {String(step.id).padStart(2, "0")}
                                    </span>

                                    <div className="how-icon">
                                        <Icon
                                            size={75}
                                            strokeWidth={1.4}
                                        />
                                    </div>

                                    <Sparkles
                                        className="how-sparkle"
                                        size={30}
                                    />

                                </div>

                                <h3>{step.title}</h3>

                                <p>{step.description}</p>

                                {index < steps.length - 1 && (
                                    <ArrowRight
                                        className="how-connector"
                                        size={32}
                                        strokeWidth={1.4}
                                        aria-hidden="true"
                                    />
                                )}

                            </motion.li>
                        );
                    })}

                </motion.ol>

                {/* Bottom CTA */}

                <motion.div
                    className="how-bottom"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >

                    <p>
                        Your skin. Your pace. Your rules.
                    </p>

                    <Link
                        to="/register"
                        className="how-cta"
                    >
                        Start Your Skin Era
                        <ArrowUpRight size={20} />
                    </Link>

                    <small>
                        A little self-love goes a long way.
                    </small>

                </motion.div>

            </div>

        </section>
    );
};

export default HowItWorks;
