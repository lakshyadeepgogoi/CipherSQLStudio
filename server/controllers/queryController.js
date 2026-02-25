const { pgPool } = require('../config/db');
const Attempt = require('../models/Attempt');
const Assignment = require('../models/Assignment');

// Disallowed SQL commands for security
const DISALLOWED_PATTERNS = [
    /\bDROP\b/i,
    /\bALTER\b/i,
    /\bTRUNCATE\b/i,
    /\bCREATE\b/i,
    /\bINSERT\b/i,
    /\bUPDATE\b/i,
    /\bDELETE\b/i,
    /\bGRANT\b/i,
    /\bREVOKE\b/i,
    /\bCOPY\b/i,
    /\bEXECUTE\b/i,
    /\bDO\b\s*\$/i,
    /\bpg_/i,
    /\binformation_schema\b/i,
];

// Validate and sanitize the query
const validateQuery = (query) => {
    if (!query || typeof query !== 'string') {
        return { valid: false, message: 'Query is required and must be a string' };
    }

    const trimmed = query.trim();

    if (trimmed.length === 0) {
        return { valid: false, message: 'Query cannot be empty' };
    }

    if (trimmed.length > 5000) {
        return { valid: false, message: 'Query is too long (max 5000 characters)' };
    }

    // Check for disallowed patterns
    for (const pattern of DISALLOWED_PATTERNS) {
        if (pattern.test(trimmed)) {
            return {
                valid: false,
                message: `Query contains disallowed operation: ${pattern.source.replace(/\\b/g, '')}. Only SELECT queries are allowed.`,
            };
        }
    }

    // Must start with SELECT or WITH
    if (!/^\s*(SELECT|WITH)\b/i.test(trimmed)) {
        return {
            valid: false,
            message: 'Only SELECT queries (including CTEs with WITH) are allowed.',
        };
    }

    return { valid: true };
};

// POST /api/query/execute
const executeQuery = async (req, res) => {
    const { query, assignmentId } = req.body;
    const startTime = Date.now();

    // Validate the query
    const validation = validateQuery(query);
    if (!validation.valid) {
        return res.status(400).json({
            success: false,
            message: validation.message,
        });
    }

    let client;
    try {
        // Verify assignment exists
        const assignment = await Assignment.findById(assignmentId);
        if (!assignment) {
            return res.status(404).json({
                success: false,
                message: 'Assignment not found',
            });
        }

        client = await pgPool.connect();

        // Set statement timeout to prevent long-running queries 
        await client.query('SET statement_timeout = 5000');
        // Set read-only transaction
        await client.query('SET default_transaction_read_only = ON');

        const result = await client.query(query.trim());
        const executionTime = Date.now() - startTime;

        // Save the attempt
        await Attempt.create({
            assignmentId,
            query: query.trim(),
            isSuccess: true,
            resultSummary: `Returned ${result.rows.length} row(s)`,
            executionTimeMs: executionTime,
            sessionId: req.headers['x-session-id'] || '',
        });

        res.status(200).json({
            success: true,
            data: {
                columns: result.fields.map((f) => f.name),
                rows: result.rows,
                rowCount: result.rowCount,
                executionTimeMs: executionTime,
            },
        });
    } catch (error) {
        const executionTime = Date.now() - startTime;

        // Save the failed attempt
        await Attempt.create({
            assignmentId,
            query: query.trim(),
            isSuccess: false,
            errorMessage: error.message,
            executionTimeMs: executionTime,
            sessionId: req.headers['x-session-id'] || '',
        }).catch(() => { });

        res.status(400).json({
            success: false,
            message: error.message,
            hint: error.hint || null,
            position: error.position || null,
        });
    } finally {
        if (client) {
            // Reset settings before releasing
            try {
                await client.query('SET default_transaction_read_only = OFF');
            } catch (e) { }
            client.release();
        }
    }
};

module.exports = { executeQuery };
