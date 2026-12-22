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

        if (!confirmDelete) {
            return;
        }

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
        <div>
            <Navbar />

            <h1>Security Dashboard</h1>
            <h2>Welcome, {user?.name}!</h2>

            <hr />

            <h3>Register New Parcel</h3>

            <form onSubmit={handleRegisterParcel}>
                <input
                    type="email"
                    placeholder="Resident Email"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Apartment Number"
                    value={apartment}
                    onChange={(e) => setApartment(e.target.value)}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    placeholder="Delivery Company"
                    value={deliveryCompany}
                    onChange={(e) => setDeliveryCompany(e.target.value)}
                    required
                />

                <br /><br />

                <textarea
                    placeholder="Parcel Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <br /><br />

                <button type="submit">Register Parcel</button>
            </form>

            <hr />

            <h3>All Registered Parcels</h3>

            {message && <p>{message}</p>}

            {parcels.length === 0 && !message && (
                <p>No parcels have been registered yet.</p>
            )}

            {parcels.map((parcel) => (
                <div key={parcel._id}>
                    <h4>{parcel.deliveryCompany}</h4>

                    <p>Recipient: {parcel.recipient}</p>
                    <p>Apartment: {parcel.apartment}</p>
                    <p>Status: {parcel.status}</p>
                    <p>Description: {parcel.description || "N/A"}</p>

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
                        onClick={() => handleStatusUpdate(parcel._id)}
                    >
                        Update Status
                    </button>

                    <button
                        onClick={() => handleDeleteParcel(parcel._id)}
                 >
                        Delete Parcel
                    </button>

                    <hr />
                </div>
            ))}
        </div>
    );
}

export default SecurityDashboard;