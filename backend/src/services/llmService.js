const { Ollama } = require('@langchain/ollama');
const { PromptTemplate } = require('@langchain/core/prompts');

const ollama = new Ollama({
    baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
    model: process.env.LLM_MODEL || 'llama3',
    requestTimeout: 60000, // 60 seconds timeout
});

// Prompt for converting NL to Structured Workflow JSON
const workflowPrompt = PromptTemplate.fromTemplate(`
You are an AI Agent Workflow Generator.
TASK: Convert the user's plain English request into a structured JSON workflow.

SCHEMA:
{{
  "name": "agent name",
  "goal": "main goal",
  "steps": [
    {{ "id": 1, "task": "task description", "tool": "tool_name" }}
  ]
}}

USER REQUEST: {input}

IMPORTANT:
- Return ONLY the JSON object.
- NO conversational text before or after the JSON.
- Ensure all JSON fields are present.
`);

const generateWorkflow = async (input) => {
    try {
        const chain = workflowPrompt.pipe(ollama);
        const result = await chain.invoke({ input });
        
        // Robust JSON Extraction
        const jsonMatch = result.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            try {
                return JSON.parse(jsonMatch[0]);
            } catch (pErr) {
                // If simple parse fails, try basic sanitization
                const sanitized = jsonMatch[0]
                    .replace(/[\u0000-\u001F\u007F-\u009F]/g, '')
                    .trim();
                return JSON.parse(sanitized);
            }
        }
        throw new Error('LLM failed to provide a valid JSON workflow format.');
    } catch (err) {
        console.error('Workflow Generation Error:', err);
        throw new Error(`Agent creation failed: ${err.message}`);
    }
};

const chatWithKnowledge = async (query, context) => {
    const ragPrompt = PromptTemplate.fromTemplate(`
    You are a helpful assistant. Use the following context to answer the user query.
    If you don't know the answer, say you don't know.
    
    Context: {context}
    
    Query: {query}
    `);

    const chain = ragPrompt.pipe(ollama);
    return await chain.invoke({ context, query });
};

module.exports = {
    generateWorkflow,
    chatWithKnowledge
};
