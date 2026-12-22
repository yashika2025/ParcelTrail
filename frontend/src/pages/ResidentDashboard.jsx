
import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function ResidentDashboard() {
    const user = JSON.parse(localStorage.getItem("user"));

    const [parcels, setParcels] = useState([]);
    const [message, setMessage] = useState("Loading your parcels...");

    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleString("en-IN", {
            timeZone: "Asia/Kolkata",
            dateStyle: "medium",
            timeStyle: "short"
        });
    };

    const fetchParcels = async () => {
        try {
            const response = await API.get("/parcels/my");
            setParcels(response.data.parcels);
            setMessage("");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to load parcels."
            );
        }
    };

    useEffect(() => {
        fetchParcels();
    }, []);

    return (
        <div className="dashboard-page">
            <Navbar />

            <main className="dashboard-container">

                <section className="dashboard-welcome">
                    <div>
                        <p className="dashboard-tag">RESIDENT PORTAL</p>
                        <h1>Welcome back, {user?.name}!</h1>
                        <p>
                            Keep track of your deliveries and stay updated
                            on every parcel.
                        </p>
                    </div>

                    <div className="parcel-count">
                        <span>Total Parcels</span>
                        <strong>{parcels.length}</strong>
                    </div>
                </section>

                <section className="parcel-section">
                    <div className="section-heading">
                        <h2>My Parcels</h2>
                        <p>Your delivery overview</p>
                    </div>

                    {message && <p className="dashboard-message">{message}</p>}

                    {parcels.length === 0 && !message && (
                        <div className="empty-parcels">
                            <div className="empty-icon">📦</div>
                            <h3>No parcels yet</h3>
                            <p>
                                When the security desk registers a parcel
                                for you, it will appear here.
                            </p>
                        </div>
                    )}

                    <div className="parcel-grid">
                        {parcels.map((parcel) => (
                            <div className="resident-parcel-card" key={parcel._id}>

                                <div className="parcel-card-header">
                                    <div>
                                        <span className="parcel-label">
                                            DELIVERY COMPANY
                                        </span>
                                        <h3>{parcel.deliveryCompany}</h3>
                                    </div>

                                    <span
                                        className={`status-badge status-${parcel.status.toLowerCase().replaceAll(" ", "-")}`}
                                    >
                                        {parcel.status}
                                    </span>
                                </div>

                                <div className="parcel-details">
                                    <p>
                                        <strong>Apartment:</strong> {parcel.apartment}
                                    </p>

                                    <p>
                                        <strong>Description:</strong>{" "}
                                        {parcel.description || "N/A"}
                                    </p>
                                </div>

                                <div className="parcel-timeline">
                                    <h4>Delivery Timeline</h4>

                                    <div className="timeline-item">
                                        <span className="timeline-dot"></span>
                                        <div>
                                            <strong>Parcel Registered</strong>
                                            <p>{formatDate(parcel.createdAt)}</p>
                                        </div>
                                    </div>

                                    <div className="timeline-item">
                                        <span className={`timeline-dot ${parcel.receivedAt ? "completed" : ""}`}></span>
                                        <div>
                                            <strong>Received by Security</strong>
                                            <p>{formatDate(parcel.receivedAt)}</p>
                                        </div>
                                    </div>

                                    <div className="timeline-item">
                                        <span className={`timeline-dot ${parcel.collectedAt ? "completed" : ""}`}></span>
                                        <div>
                                            <strong>Collected by Resident</strong>
                                            <p>{formatDate(parcel.collectedAt)}</p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                </section>

            </main>
        </div>
    );
}

export default ResidentDashboard;
