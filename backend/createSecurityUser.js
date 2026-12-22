
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
require("dotenv").config({ path: __dirname + "/.env" });

const User = require("./models/User");

const createSecurityUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const email = "security@parceltrail.com";
        const password = "Security@123";

        // Check whether the account already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log("Security account already exists.");
            return;
        }

        // Hash the password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create security account
        const securityUser = await User.create({
            name: "ParcelTrail Security",
            email,
            passwordHash,
            role: "security"
        });

        console.log("Security account created successfully!");
        console.log("Email:", securityUser.email);
        console.log("Role:", securityUser.role);

    } catch (error) {
        console.error("Error creating security account:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createSecurityUser();
