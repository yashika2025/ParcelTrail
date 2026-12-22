
import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function SecurityDashboard() {
    const user = JSON.parse(localStorage.getItem("user"));

    const [parcels, setParcels] = useState([]);
    const [message, setMessage] = useState("Loading parcels...");

    const [recipientEmail, setRecipientEmail] = useState("");
    const [apartment, setApartment] = useState("");
    const [deliveryCompany, setDeliveryCompany] = useState("");
    const [description, setDescription] = useState("");

    const [selectedStatuses, setSelectedStatuses] = useState({});

    const statuses = [
        "Pending",
        "Received",
        "Ready for Collection",
        "Collected"
    ];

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
            const response = await API.get("/parcels");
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

    const handleRegisterParcel = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/parcels", {
                recipientEmail,
                apartment,
                deliveryCompany,
                description
            });

            alert(response.data.message);

            setRecipientEmail("");
            setApartment("");
            setDeliveryCompany("");
            setDescription("");

            fetchParcels();
        } catch (error) {
            alert(
                error.response?.data?.message || "Failed to register parcel."
            );
        }
    };

    const handleStatusUpdate = async (parcelId) => {
        try {
            const newStatus = selectedStatuses[parcelId];

            if (!newStatus) {
                alert("Please select a status.");
                return;
            }

            await API.put(`/parcels/${parcelId}`, {
                status: newStatus
            });

            alert("Parcel status updated successfully!");
            fetchParcels();
        } catch (error) {
            alert(
                error.response?.data?.message || "Failed to update status."
            );
        }
    };

    const handleDeleteParcel = async (parcelId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this parcel?"
        );

        if (!confirmDelete) return;

        try {
            const response = await API.delete(`/parcels/${parcelId}`);

            alert(response.data.message || "Parcel deleted successfully!");
            fetchParcels();
        } catch (error) {
            alert(
                error.response?.data?.message || "Failed to delete parcel."
            );
        }
    };

    return (
        <div className="dashboard-page">
            <Navbar />

            <main className="dashboard-container">

                <section className="dashboard-welcome">
                    <div>
                        <p className="dashboard-tag">SECURITY PORTAL</p>
                        <h1>Welcome, {user?.name}!</h1>
                        <p>
                            Manage incoming deliveries and keep residents
                            updated on their parcels.
                        </p>
                    </div>

                    <div className="parcel-count">
                        <span>Total Parcels</span>
                        <strong>{parcels.length}</strong>
                    </div>
                </section>

                <section className="security-register-section">
                    <div className="section-heading">
                        <h2>Register New Parcel</h2>
                        <p>Enter the delivery details to notify the resident through their dashboard.</p>
                    </div>

                    <form
                        className="parcel-register-form"
                        onSubmit={handleRegisterParcel}
                    >
                        <div className="form-field">
                            <label>Resident Email</label>
                            <input
                                type="email"
                                placeholder="Enter resident's registered email"
                                value={recipientEmail}
                                onChange={(e) => setRecipientEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label>Apartment Number</label>
                            <input
                                type="text"
                                placeholder="e.g. A-204"
                                value={apartment}
                                onChange={(e) => setApartment(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label>Delivery Company</label>
                            <input
                                type="text"
                                placeholder="e.g. Amazon, Flipkart"
                                value={deliveryCompany}
                                onChange={(e) => setDeliveryCompany(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label>Parcel Description</label>
                            <textarea
                                placeholder="Optional parcel details"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows="3"
                            />
                        </div>

                        <button type="submit" className="register-parcel-button">
                            + Register Parcel
                        </button>
                    </form>
                </section>

                <section className="security-parcels-section">
                    <div className="section-heading">
                        <h2>All Registered Parcels</h2>
                        <p>View and manage parcel deliveries.</p>
                    </div>

                    {message && <p className="dashboard-message">{message}</p>}

                    {parcels.length === 0 && !message && (
                        <div className="empty-parcels">
                            <div className="empty-icon">📦</div>
                            <h3>No parcels registered yet</h3>
                            <p>Newly registered parcels will appear here.</p>
                        </div>
                    )}

                    <div className="security-parcel-grid">
                        {parcels.map((parcel) => (
                            <div className="security-parcel-card" key={parcel._id}>

                                <div className="parcel-card-header">
                                    <div>
                                        <span className="parcel-label">
                                            DELIVERY COMPANY
                                        </span>
                                        <h3>{parcel.deliveryCompany}</h3>
                                    </div>

                                    <span className={`status-badge status-${parcel.status.toLowerCase().replaceAll(" ", "-")}`}>
                                        {parcel.status}
                                    </span>
                                </div>

                                <div className="security-parcel-details">
                                    <p><strong>Recipient:</strong> {parcel.recipient}</p>
                                    <p><strong>Apartment:</strong> {parcel.apartment}</p>
                                    <p><strong>Description:</strong> {parcel.description || "N/A"}</p>
                                </div>

                                <div className="security-timestamps">
                                    <p><strong>Registered:</strong> {formatDate(parcel.createdAt)}</p>
                                    <p><strong>Received:</strong> {formatDate(parcel.receivedAt)}</p>
                                    <p><strong>Collected:</strong> {formatDate(parcel.collectedAt)}</p>
                                </div>

                                <div className="parcel-management">
                                    <label>Update Delivery Status</label>

                                    <select
                                        value={selectedStatuses[parcel._id] || parcel.status}
                                        onChange={(e) =>
                                            setSelectedStatuses({
                                                ...selectedStatuses,
                                                [parcel._id]: e.target.value
                                            })
                                        }
                                    >
                                        {statuses.map((status) => (
                                            <option key={status} value={status}>
                                                {status}
                                            </option>
                                        ))}
                                    </select>

                                    <button
                                        className="update-status-button"
                                        onClick={() => handleStatusUpdate(parcel._id)}
                                    >
                                        Update Status
                                    </button>

                                    <button
                                        className="delete-parcel-button"
                                        onClick={() => handleDeleteParcel(parcel._id)}
                                    >
                                        Delete Parcel
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>
                </section>

            </main>
        </div>
    );
}

export default SecurityDashboard;
