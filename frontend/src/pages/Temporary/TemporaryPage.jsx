
import { Link } from "react-router-dom";

import {
    Flower2,
    Sparkles,
    ShieldCheck,
    ArrowLeft
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import LogoutButton from "../../components/LogoutButton";

import "./TemporaryPage.css";

const TemporaryPage = ({
    type = "onboarding"
}) => {

    const { user } = useAuth();

    const isOnboarding = type === "onboarding";

    return (
        <main className="temporary-page">

            <header className="temporary-header">

                <Link
                    to="/"
                    className="temporary-logo"
                >
                    moody<span>mirchi.</span>
                </Link>

                <div className="temporary-header-actions">

                    <span className="temporary-session">
                        <ShieldCheck size={17} />
                        Authenticated session
                    </span>

                    <LogoutButton />

                </div>

            </header>

            <section className="temporary-card">

                <div className="temporary-icon">

                    {isOnboarding
                        ? <Flower2 size={36} />
                        : <Sparkles size={36} />
                    }

                </div>

                <span className="temporary-label">
                    {isOnboarding
                        ? "01 / YOUR PERSONAL SKIN JOURNEY"
                        : "02 / YOUR PERSONAL SKIN SPACE"
                    }
                </span>

                <h1>
                    {isOnboarding ? "Meet Your " : "The Hot "}
                    <span>
                        {isOnboarding ? "Skin." : "Spot."}
                    </span>
                </h1>

                <p>
                    Hey, {user.name}!{" "}
                    {isOnboarding
                        ? "Your personalized skincare journey starts here."
                        : "Welcome to your personal skincare space."
                    }
                </p>

                <div className="temporary-details">

                    <div className="temporary-detail-row">
                        <span>Authentication</span>
                        <strong>Successful ✓</strong>
                    </div>

                    <div className="temporary-detail-row">
                        <span>Skin profile</span>
                        <strong>
                            {user.isOnboarded
                                ? "Completed"
                                : "Pending"
                            }
                        </strong>
                    </div>

                </div>

                <small>
                    {isOnboarding
                        ? "Full onboarding experience coming in Phase 4."
                        : "Full dashboard experience coming in Phase 5."
                    }
                </small>

                <Link
                    to="/"
                    className="temporary-home-link"
                >
                    <ArrowLeft size={16} />
                    Back to home
                </Link>

            </section>

        </main>
    );
};

export default TemporaryPage;