const { addDocuments, queryDocuments } = require('../services/vectorService');
const { chatWithKnowledge } = require('../services/llmService');
const fs = require('fs');
let pdfParse = require('pdf-parse');
// Handle CJS/ESM interop if necessary
if (typeof pdfParse !== 'function' && pdfParse.default) {
    pdfParse = pdfParse.default;
}
const mammoth = require('mammoth');
const { listDocuments } = require('../services/vectorService');

const uploadDocument = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
        const filePath = req.file.path;
        try {
            if (req.file.size > 10 * 1024 * 1024) { // 10MB limit
                fs.unlinkSync(filePath);
                return res.status(400).json({ error: 'File too large. Max 10MB allowed.' });
            }

            const fileExt = req.file.originalname.split('.').pop().toLowerCase();
            let text = '';

            if (fileExt === 'pdf') {
                const dataBuffer = fs.readFileSync(filePath);
                const data = await pdfParse(dataBuffer);
                text = data.text;
            } else if (fileExt === 'docx') {
                const result = await mammoth.extractRawText({ path: filePath });
                text = result.value;
            } else if (fileExt === 'txt') {
                text = fs.readFileSync(filePath, 'utf8');
            } else {
                return res.status(400).json({ error: 'Unsupported file type' });
            }

            // Add to ChromaDB with automatic chunking
            await addDocuments(text.trim(), { name: req.file.originalname, type: fileExt });

            res.status(200).json({ message: 'Document indexed successfully' });
        } catch (err) {
            console.error('Upload processing error:', err);
            const isChromaDown =
                typeof err?.message === 'string' &&
                /chroma|chromadb|connect to chromadb|ChromaConnectionError/i.test(err.message);

            res.status(isChromaDown ? 503 : 502).json({
                error: 'Failed to process document. Please try again.',
                details: err?.message
            });
        } finally {
            // Ensure temp file is cleaned up even if vector indexing fails
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        }

    } catch (err) {
        console.error('Upload Error:', err);
        res.status(500).json({ error: 'Failed to process document. Please try again.' });
    }
};

const queryKnowledge = async (req, res) => {
    try {
        const { query } = req.body;
        if (!query || typeof query !== 'string') {
            return res.status(400).json({ error: 'query is required and must be a string' });
        }

        // 1. Get context from Vector DB (degrade gracefully if Chroma is down)
        let context = 'No relevant documents found.';
        try {
            context = await queryDocuments(query);
        } catch (vecErr) {
            console.error('Vector search error:', vecErr);
            // Continue without context so the UI doesn't hard-fail.
        }

        // 2. Generate answer using LLM
        let answer;
        try {
            answer = await chatWithKnowledge(query, context);
        } catch (llmErr) {
            console.error('LLM error:', llmErr);
            return res.status(502).json({ error: llmErr.message || 'Failed to reach AI model' });
        }

        res.json({ answer, context });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getDocuments = async (req, res) => {
    try {
        const docs = await listDocuments();
        res.json(docs);
    } catch (err) {
        console.error('List Documents Error:', err);
        res.status(500).json({ error: 'Failed to fetch documents' });
    }
};

module.exports = {
    uploadDocument,
    queryKnowledge,
    getDocuments
};
