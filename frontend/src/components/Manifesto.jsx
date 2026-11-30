
import { motion } from "framer-motion";
import { Sparkles, Heart, Flower2 } from "lucide-react";
import "./Manifesto.css";

const Manifesto = () => {

    const reveal = {
        hidden: {
            opacity: 0,
            y: 30
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7 }
        }
    };

    return (
        <section className="manifesto-section" id="about">

            <div className="manifesto-container">

                <motion.div
                    className="manifesto-content"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.2
                            }
                        }
                    }}
                >

                    <motion.div
                        className="manifesto-left"
                        variants={reveal}
                    >
                        <h2>
                            Your skin isn't a
                            <span>problem to fix.</span>
                        </h2>
                    </motion.div>

                    <motion.div
                        className="manifesto-right"
                        variants={reveal}
                    >

                        <p>
                            Some days it's glowing. Some days
                            it's breaking out. And some days,
                            it has a personality of its own.
                        </p>

                        <p>
                            Living with PCOS or PCOD can make
                            skincare feel unpredictable.
                            MoodyMirchi helps you understand
                            your skin, recognize its patterns,
                            and build routines that adapt
                            to your needs.
                        </p>

                        <p>
                            Because skincare should be about
                            understanding yourself, not
                            chasing perfection.
                        </p>

                        <div className="manifesto-sticker">
                            <Heart size={24} />
                            <span>
                                Less perfection.
                                <br />
                                More connection.
                            </span>
                        </div>

                    </motion.div>

                </motion.div>

                <div className="manifesto-values">

                    <span>
                        <Flower2 size={18} />
                        HORMONE-AWARE
                    </span>

                    <span>
                        <Sparkles size={18} />
                        PERSONALIZED
                    </span>

                    <span>
                        <Heart size={18} />
                        JUDGEMENT-FREE
                    </span>

                </div>

            </div>

        </section>
    );
};

export default Manifesto;
