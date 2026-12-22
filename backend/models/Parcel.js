const mongoose = require("mongoose");

const parcelSchema = new mongoose.Schema({

    recipient: {
        type: String,
        required: true
    },

    recipientUserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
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
        enum: ["Pending", "Received", "Ready for Collection", "Collected"],
        default: "Pending"
    },

    receivedAt: {
        type: Date,
        default: null
    },

    collectedAt: {
        type: Date,
        default: null
    }

}, { timestamps: true });

module.exports = mongoose.model("Parcel", parcelSchema);