const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
    // Step 1: Basic Details
    name: { type: String, required: true },
    type: { type: String, required: true },
    industry: { type: String, required: true },
    website: { type: String },
    email: { type: String },

    // Step 2: Contact Person
    contactPerson: {
        fullName: { type: String, required: true },
        designation: { type: String, required: true },
        mobile: { type: String, required: true },
        email: { type: String, required: true },
        alternatePhone: { type: String }
    },

    // Step 3: Address + Legal
    address: {
        line1: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        pincode: { type: String, required: true },
        country: { type: String, required: true }
    },
    legal: {
        gst: { type: String },
        pan: { type: String },
        cin: { type: String }
    },

    // Step 4: ISO Details
    iso: {
        isCertified: { type: Boolean, default: false },
        standardType: { type: String },
        certNumber: { type: String },
        issuingBody: { type: String },
        issueDate: { type: Date },
        expiryDate: { type: Date },
        certFileUrl: { type: String },

        // If not certified
        applyingForIso: { type: Boolean },
        interestedIsoTypes: [{ type: String }]
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema);
