const mongoose = require('mongoose');

const columnSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, required: true },
    constraints: { type: String, default: '' },
});

const tableSchema = new mongoose.Schema({
    tableName: { type: String, required: true },
    columns: [columnSchema],
    sampleData: { type: [[mongoose.Schema.Types.Mixed]], default: [] },
});

const assignmentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Assignment title is required'],
            trim: true,
        },
        description: {
            type: String,
            required: [true, 'Assignment description is required'],
        },
        difficulty: {
            type: String,
            enum: ['Easy', 'Medium', 'Hard'],
            default: 'Easy',
        },
        category: {
            type: String,
            default: 'General',
        },
        question: {
            type: String,
            required: [true, 'Question text is required'],
        },
        expectedOutput: {
            type: String,
            default: '',
        },
        hint: {
            type: String,
            default: '',
        },
        tables: [tableSchema],
        pgSetupSQL: {
            type: String,
            required: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Assignment', assignmentSchema);
