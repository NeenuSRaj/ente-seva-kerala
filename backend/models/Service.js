const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        titleMl: { type: String, required: true },
        category: { type: String, required: true },
        state: { type: String, default: 'Kerala' },
        description: { type: String, required: true },
        descriptionMl: { type: String, required: true },
        eligibility: [{ type: String }],
        requiredDocuments: [
            {
                docName: { type: String, required: true },
                docNameMl: { type: String, required: true },
                isMandatory: { type: Boolean, default: true },
            },
        ],
        applicationSteps: [{ type: String }],
        fees: { type: String, default: 'Check official portal' },
        processingTime: { type: String, default: 'Varies by office' },
        officialLink: { type: String, required: true },
        lastVerified: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);