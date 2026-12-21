
const express = require("express");

const router = express.Router();
const Parcel = require("../models/Parcel");

router.post("/", async (req, res) => {

    try {
        const parcel = req.body;

        if (!parcel.recipient || !parcel.apartment || !parcel.deliveryCompany) {
            return res.status(400).json({
                message: "Please provide all required parcel details."
            });
        }

        const newParcel = await Parcel.create(parcel);

        res.status(201).json({
            message: "Parcel received successfully!",
            parcel: newParcel
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to register parcel.",
            error: error.message
        });
    }

});


router.get("/", async (req, res) => {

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


router.get("/:id", async (req, res) => {

    try {
        const parcel = await Parcel.findById(req.params.id);

        if (!parcel) {
            return res.status(404).json({
                message: "Parcel not found."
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


router.put("/:id", async (req, res) => {

    try {
        const updatedParcel = await Parcel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedParcel) {
            return res.status(404).json({
                message: "Parcel not found."
            });
        }

        res.status(200).json({
            message: "Parcel updated successfully!",
            parcel: updatedParcel
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update parcel.",
            error: error.message
        });
    }

});


router.delete("/:id", async (req, res) => {

    try {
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
