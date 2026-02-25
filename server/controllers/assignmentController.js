const Assignment = require('../models/Assignment');


const getAllAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find({ isActive: true })
            .select('title description difficulty category createdAt')
            .sort({ difficulty: 1, createdAt: -1 });

        res.status(200).json({
            success: true,
            count: assignments.length,
            data: assignments,
        });
    } catch (error) {
        console.error('Error fetching assignments:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch assignments',
        });
    }
};


const getAssignmentById = async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id);

        if (!assignment) {
            return res.status(404).json({
                success: false,
                message: 'Assignment not found',
            });
        }

        res.status(200).json({
            success: true,
            data: assignment,
        });
    } catch (error) {
        console.error('Error fetching assignment:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch assignment',
        });
    }
};

module.exports = { getAllAssignments, getAssignmentById };
