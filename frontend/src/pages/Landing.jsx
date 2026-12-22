
import { Link } from "react-router-dom";

function Landing() {
    return (
        <div className="landing-page">

            <nav className="landing-navbar">
                <h2>ParcelTrail<span>.</span></h2>

                <div className="nav-links">
                    <Link to="/login">Login</Link>
                    <Link to="/register" className="nav-button">
                        Get Started
                    </Link>
                </div>
            </nav>

            <section className="hero-section">
                <div className="hero-content">
                    <p className="hero-tag">SMART PARCEL MANAGEMENT</p>

                    <h1>
                        Your Parcels,
                        <br />
                        <span>Always in Sight.</span>
                    </h1>

                    <p className="hero-description">
                        A smarter way to manage apartment deliveries.
                        Stay updated, track your parcels and never miss
                        a delivery again.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/register" className="primary-button">
                            Get Started
                        </Link>

                        <Link to="/login" className="secondary-button">
                            Sign In
                        </Link>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="parcel-illustration">
                        <div className="parcel-icon">📦</div>
                        <h3>Your delivery journey</h3>
                        <p>Registered → Received → Collected</p>
                        <span>Simple. Secure. Organized.</span>
                    </div>
                </div>
            </section>

            <section className="features-section">
                <h2>Everything you need for easier deliveries</h2>

                <div className="feature-cards">
                    <div className="feature-card">
                        <span>📍</span>
                        <h3>Easy Tracking</h3>
                        <p>
                            Check your parcel status whenever you need.
                        </p>
                    </div>

                    <div className="feature-card">
                        <span>🔔</span>
                        <h3>Clear Updates</h3>
                        <p>
                            Know when your parcel is received and collected.
                        </p>
                    </div>

                    <div className="feature-card">
                        <span>🔒</span>
                        <h3>Secure Access</h3>
                        <p>
                            Separate access for residents and security staff.
                        </p>
                    </div>
                </div>
            </section>

            <footer className="landing-footer">
                <h3>ParcelTrail.</h3>
                <p>Making apartment deliveries simpler.</p>
                <p>© 2026 ParcelTrail. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default Landing;
