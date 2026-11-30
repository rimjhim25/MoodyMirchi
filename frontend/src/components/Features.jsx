
import { motion } from "framer-motion";
import {
    Sun,
    Moon,
    Sparkles,
    FlaskConical,
    CalendarHeart,
    ShoppingBag,
    HeartPulse,
    ArrowUpRight
} from "lucide-react";
import "./Features.css";

const features = [
    {
        id: 1,
        title: "Mood Check.",
        description:
            "Check in with your skin every day and understand what it's trying to tell you.",
        icon: Sun,
        theme: "pistachio",
        size: "wide"
    },
    {
        id: 2,
        title: "Your Skin Era.",
        description:
            "Personalized AM and PM routines that adapt to your changing skin needs.",
        icon: Sparkles,
        theme: "yellow",
        size: "normal"
    },
    {
        id: 3,
        title: "Spill the Ingredients.",
        description:
            "Understand skincare ingredients and check their compatibility with your skin.",
        icon: FlaskConical,
        theme: "cream",
        size: "normal"
    },
    {
        id: 4,
        title: "Hormone Diaries.",
        description:
            "Track your cycle and skin changes to discover patterns over time.",
        icon: CalendarHeart,
        theme: "peach",
        size: "normal"
    },
    {
        id: 5,
        title: "The Glow Edit.",
        description:
            "Discover skincare products based on your concerns, preferences and skin profile.",
        icon: ShoppingBag,
        theme: "pistachio",
        size: "normal"
    },
    {
        id: 6,
        title: "Mirchi SOS.",
        description:
            "Having a difficult skin day? Find gentle guidance and simplified skincare routines.",
        icon: HeartPulse,
        theme: "espresso",
        size: "full"
    }
];

const Features = () => {

    const cardVariants = {
        hidden: {
            opacity: 0,
            y: 25
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <section className="features-section" id="features">

            <div className="features-container">

                <motion.div
                    className="features-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >

                    <span className="features-eyebrow">
                        02 / THE MOODYMIRCHI TOOLKIT
                    </span>

                    <h2>
                        Good skin days start with
                        <span>knowing your skin.</span>
                    </h2>

                    <p>
                        Everything your moody skin needs,
                        all in one place.
                    </p>

                </motion.div>

                <motion.div
                    className="features-grid"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.1
                            }
                        }
                    }}
                >

                    {features.map((feature) => {

                        const Icon = feature.icon;

                        return (
                            <motion.article
                                key={feature.id}
                                className={`feature-card
                                    feature-${feature.theme}
                                    feature-${feature.size}`}
                                variants={cardVariants}
                            >

                                <div className="feature-card-top">

                                    <div className="feature-icon">
                                        <Icon size={30} />
                                    </div>

                                    <ArrowUpRight
                                        size={22}
                                        className="feature-arrow"
                                        aria-hidden="true"
                                    />

                                </div>

                                <div className="feature-card-content">

                                    <h3>{feature.title}</h3>

                                    <p>{feature.description}</p>

                                </div>

                                {feature.id === 1 && (
                                    <div
                                        className="feature-moods"
                                        aria-hidden="true"
                                    >
                                        {["😊", "😌", "😣", "😴"].map(
                                            (mood) => (
                                                <span key={mood}>
                                                    {mood}
                                                </span>
                                            )
                                        )}
                                    </div>
                                )}

                                {feature.id === 2 && (
                                    <div className="routine-preview">

                                        <div>
                                            <Sun size={17} />
                                            AM Routine
                                        </div>

                                        <div>
                                            <Moon size={17} />
                                            PM Routine
                                        </div>

                                    </div>
                                )}

                            </motion.article>
                        );
                    })}

                </motion.div>

            </div>

        </section>
    );
};

export default Features;
