
const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const Parcel = require("../models/Parcel");
const User = require("../models/User");

const jwtAuth = require("../middleware/jwtAuth");
const roleAuth = require("../middleware/roleAuth");

router.post("/", jwtAuth, roleAuth("security"), async (req, res) => {

    try {
        const {
            recipientEmail,
            apartment,
            deliveryCompany,
            description
        } = req.body;

        if (!recipientEmail || !apartment || !deliveryCompany) {
            return res.status(400).json({
                message: "Please provide all required parcel details."
            });
        }

        // Find the resident
        const resident = await User.findOne({
            email: recipientEmail.toLowerCase().trim(),
            role: "resident"
        });

        if (!resident) {
            return res.status(404).json({
                message: "Resident not found."
            });
        }

        // Create the parcel
        const newParcel = await Parcel.create({
            recipient: resident.name,
            recipientUserId: resident._id,
            createdBy: req.user.userId,
            apartment,
            deliveryCompany,
            description
        });

        res.status(201).json({
            message: "Parcel received successfully!",
            parcel: newParcel
        });

    } catch (error) {

        console.error("Parcel registration error:", error.message);

        res.status(500).json({
            message: "Failed to register parcel."
        });

    }

});

// Get parcels belonging to the logged-in resident
router.get("/my", jwtAuth, roleAuth("resident"), async (req, res) => {
    try {
        const parcels = await Parcel.find({
            recipientUserId: req.user.userId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            message: "Your parcels retrieved successfully!",
            parcels
        });

    } catch (error) {
        res.status(500).json({
            message: "Error retrieving your parcels."
        });
    }
});

router.get("/", jwtAuth, roleAuth("security"), async (req, res) => {

    try {
        const parcels = await Parcel.find();

        res.status(200).json({
            message: "Parcels retrieved successfully!",
            parcels: parcels
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve parcels.",
            error: error.message
        });
    }

});



router.get("/:id", jwtAuth, async (req, res) => {

    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid parcel ID."
            });
        }

        const parcel = await Parcel.findById(req.params.id);

        if (!parcel) {
            return res.status(404).json({
                message: "Parcel not found."
            });
        }

        if (
            req.user.role === "resident" &&
            parcel.recipientUserId.toString() !== req.user.userId
        ) {
            return res.status(403).json({
                 message: "Access denied. This parcel does not belong to you."
            });
        }

        res.status(200).json({
            message: "Parcel retrieved successfully!",
            parcel: parcel
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve parcel.",
            error: error.message
        });
    }

});



router.put("/:id", jwtAuth, roleAuth("security"), async (req, res) => {

    try {
        const { apartment, deliveryCompany, description, status } = req.body;

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                message: "Invalid parcel ID."
            });
        }

        const parcel = await Parcel.findById(req.params.id);

        if (!parcel) {
            return res.status(404).json({
                message: "Parcel not found."
            });
        }

        if (apartment !== undefined) parcel.apartment = apartment;
        if (deliveryCompany !== undefined) parcel.deliveryCompany = deliveryCompany;
        if (description !== undefined) parcel.description = description;

        // Record when parcel is received
        if (status !== undefined) {
            if (status === "Received" && parcel.status !== "Received") {
                parcel.receivedAt = new Date();
            }

            // Record when parcel is collected
            if (status === "Collected" && parcel.status !== "Collected") {
                parcel.collectedAt = new Date();
            }

            parcel.status = status;
        }

        await parcel.save();

        res.status(200).json({
            message: "Parcel updated successfully!",
            parcel
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update parcel.",
            error: error.message
        });
    }

});



router.delete("/:id", jwtAuth, roleAuth("security"), async (req, res) => {

    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
               message: "Invalid parcel ID."
           });
        }
        const deletedParcel = await Parcel.findByIdAndDelete(req.params.id);

        if (!deletedParcel) {
            return res.status(404).json({
                message: "Parcel not found."
            });
        }

        res.status(200).json({
            message: "Parcel deleted successfully!",
            parcel: deletedParcel
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete parcel.",
            error: error.message
        });
    }

});


module.exports = router;
