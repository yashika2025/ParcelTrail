const mongoose = require("mongoose");

const parcelSchema = new mongoose.Schema({

    recipient: {
        type: String,
        required: true
    },

    apartment: {
        type: String,
        required: true
    },

    deliveryCompany: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    status: {
        type: String,
        default: "Pending"
    }

}, { timestamps: true });

module.exports = mongoose.model("Parcel", parcelSchema);