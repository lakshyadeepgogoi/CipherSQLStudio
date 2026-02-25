const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Helper: call Gemini with retry on 429
async function callGeminiWithRetry(model, prompt, maxRetries = 2) {
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            const result = await model.generateContent(prompt);
            return result.response.text();
        } catch (error) {
            const isRateLimit = error?.status === 429 ||
                error?.message?.includes('429') ||
                error?.message?.includes('Too Many Requests') ||
                error?.message?.includes('RESOURCE_EXHAUSTED');

            if (isRateLimit && attempt < maxRetries) {
                const waitSec = 30 * (attempt + 1); // 30s, 60s
                console.log(`Gemini rate limit hit. Retrying in ${waitSec}s... (attempt ${attempt + 1}/${maxRetries})`);
                await new Promise(resolve => setTimeout(resolve, waitSec * 1000));
            } else {
                throw error; // rethrow if not rate-limit or out of retries
            }
        }
    }
}

const getHint = async (req, res) => {
    try {
        const { question, tableSchemas, userQuery, errorMessage } = req.body;

        if (!question) {
            return res.status(400).json({
                success: false,
                message: 'Assignment question is required to generate a hint.',
            });
        }

        // Build context-aware prompt that provides hints, NOT solutions
        const prompt = buildHintPrompt(question, tableSchemas, userQuery, errorMessage);

        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const hintText = await callGeminiWithRetry(model, prompt);

        res.status(200).json({
            success: true,
            data: {
                hint: hintText,
            },
        });
    } catch (error) {
        console.error('LLM Hint Error:', error);

        // Check if it's still a rate-limit error after retries
        const isRateLimit = error?.status === 429 ||
            error?.message?.includes('429') ||
            error?.message?.includes('RESOURCE_EXHAUSTED');

        if (isRateLimit) {
            return res.status(429).json({
                success: false,
                message: 'Gemini API free tier rate limit reached. Please wait 1-2 minutes and try again.',
            });
        }

        res.status(500).json({
            success: false,
            message: 'Failed to generate hint. Please try again.',
        });
    }
};

function buildHintPrompt(question, tableSchemas, userQuery, errorMessage) {
    let prompt = `You are a helpful SQL tutor for a learning platform called CipherSQLStudio. Your role is to GUIDE the student, NOT give them the answer.

CRITICAL RULES:
1. NEVER provide the complete SQL query solution.
2. NEVER write out SELECT statements that would solve the problem.
3. Instead, give conceptual hints about which SQL concepts to use.
4. Point them in the right direction with questions and suggestions.
5. If they have an error, explain WHAT the error means, not how to fix it directly.
6. Keep hints concise (2-4 sentences max).
7. Use encouraging language.

ASSIGNMENT QUESTION:
${question}

AVAILABLE TABLE SCHEMAS:
${tableSchemas || 'Not provided'}
`;

    if (userQuery) {
        prompt += `
STUDENT'S CURRENT QUERY ATTEMPT:
${userQuery}
`;
    }

    if (errorMessage) {
        prompt += `
ERROR MESSAGE FROM THEIR QUERY:
${errorMessage}
`;
    }

    prompt += `
Based on the above context, provide a helpful HINT (not the solution) to guide the student. If they have an error, explain the concept behind the error. If they haven't started, suggest which SQL concepts or clauses they should think about.`;

    return prompt;
}

module.exports = { getHint };
