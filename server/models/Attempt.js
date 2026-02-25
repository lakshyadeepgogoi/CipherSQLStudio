const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema(
    {
        assignmentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Assignment',
            required: true,
        },
        query: {
            type: String,
            required: true,
        },
        isSuccess: {
            type: Boolean,
            default: false,
        },
        resultSummary: {
            type: String,
            default: '',
        },
        errorMessage: {
            type: String,
            default: '',
        },
        executionTimeMs: {
            type: Number,
            default: 0,
        },
        sessionId: {
            type: String,
            default: '',
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Attempt', attemptSchema);
