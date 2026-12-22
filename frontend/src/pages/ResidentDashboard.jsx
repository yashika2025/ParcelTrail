
import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function ResidentDashboard() {
    const user = JSON.parse(localStorage.getItem("user"));

    const [parcels, setParcels] = useState([]);
    const [message, setMessage] = useState("Loading your parcels...");

    const fetchParcels = async () => {
        try {
            const response = await API.get("/parcels/my");

            console.log("Resident parcels response:", response.data);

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
        <div>
            <Navbar />

            <h1>Resident Dashboard</h1>
            <h2>Welcome, {user?.name}!</h2>

            <h3>My Parcels</h3>

            {message && <p>{message}</p>}

            {parcels.length === 0 && !message && (
                <p>You don't have any parcels yet.</p>
            )}

            {parcels.map((parcel) => (
                <div key={parcel._id}>
                    <h4>{parcel.deliveryCompany}</h4>
                    <p>Apartment: {parcel.apartment}</p>
                    <p>Status: {parcel.status}</p>
                    <p>Description: {parcel.description || "N/A"}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
}

export default ResidentDashboard;
