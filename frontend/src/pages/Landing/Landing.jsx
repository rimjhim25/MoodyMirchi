import Hero from "../../components/Hero";
import Manifesto from "../../components/Manifesto";
import Features from "../../components/Features";
import HowItWorks from "../../components/HowItWorks";
import WhyMoodyMirchi from "../../components/WhyMoodyMirchi";
import FinalCTA from "../../components/FinalCTA";
import "./Landing.css";

const Landing = () => {
    return (
        <main className="landing-page">
            <Hero />
            <Manifesto />
            <Features />
            <HowItWorks />
            <WhyMoodyMirchi />
            <FinalCTA />
        </main>
    );
};

export default Landing;