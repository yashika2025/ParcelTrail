require("dotenv").config({ path: __dirname + "/.env" });

const express = require("express");
const app = express();
const cors = require("cors");



const connectDB = require("./config/db");

const parcelRoutes = require("./routes/parcelRoutes");

const authRoutes = require("./routes/authRoutes");

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to ParcelTrail!");
});

app.get("/health", (req, res) => {
    res.send("ParcelTrail server is healthy!");
});

app.use("/api/auth", authRoutes);
app.use("/api/parcels", parcelRoutes);

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});