const { ChromaClient } = require('chromadb');
const { OllamaEmbeddings } = require('@langchain/ollama');
const { RecursiveCharacterTextSplitter } = require('@langchain/textsplitters');

function normalizeChromaConfig(value) {
    // Accept formats like:
    // - http://localhost:8000
    // - localhost:8000
    // - localhost
    // - http://localhost
    if (!value) return { host: 'localhost', port: 8000 };
    const trimmed = String(value).trim();

    try {
        const withProto = trimmed.includes('://') ? trimmed : `http://${trimmed}`;
        const url = new URL(withProto);
        return {
            host: url.hostname || 'localhost',
            port: url.port ? Number(url.port) : 8000
        };
    } catch {
        // Fallback: if URL parsing fails, try "host:port" split.
        const [hostPart, portPart] = trimmed.split(':');
        const port = portPart ? Number(portPart) : 8000;
        return { host: hostPart || 'localhost', port: Number.isFinite(port) ? port : 8000 };
    }
}

const { host: CHROMA_HOST, port: CHROMA_PORT } = normalizeChromaConfig(process.env.CHROMA_URL);

const client = new ChromaClient({
    host: CHROMA_HOST,
    port: CHROMA_PORT
});

const embeddings = new OllamaEmbeddings({
    baseUrl: process.env.OLLAMA_BASE_URL || 'http://localhost:11434',
    model: process.env.EMBEDDING_MODEL || 'qwen2:0.5b', // Dedicated embedding model
});

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const getOrCreateCollection = async (name = 'knowledge_base') => {
    try {
        // We provide our own embeddings (we pass `embeddings:` during `collection.add` and
        // `queryEmbeddings:` during `collection.query`), so Chroma does not need a default
        // embedding function. Passing `embeddingFunction: null` prevents Chroma from trying to
        // load @chroma-core/default-embed.
        return await client.getOrCreateCollection({ name, embeddingFunction: null });
    } catch (err) {
        console.error('ChromaDB Collection Error:', err);
        throw err;
    }
};

const addDocuments = async (text, metadata) => {
    const collection = await getOrCreateCollection();

    // 1. Split text into chunks
    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 200,
    });
    const docs = await splitter.createDocuments([text], [metadata]);

    const documents = docs.map(d => d.pageContent);
    const metadatas = docs.map(d => {
        const cleanMeta = {};
        for (const [key, value] of Object.entries(d.metadata)) {
            if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean' || value === null) {
                cleanMeta[key] = value;
            } else {
                // Remove or stringify nested objects (ChromaDB doesn't support them)
                // cleanMeta[key] = JSON.stringify(value); 
            }
        }
        return cleanMeta;
    });
    const ids = docs.map((_, i) => `${Date.now()}-${i}`);

    console.log(`Generating embeddings for ${docs.length} chunks...`);
    
    // Sequential embedding for stability, especially if GPU is busy
    const embeddingVectors = [];
    for (const doc of documents) {
        const vector = await embeddings.embedQuery(doc);
        embeddingVectors.push(vector);
        await sleep(500); // Small cooldown for GPU/VRAM stability
    }

    await collection.add({
        ids,
        embeddings: embeddingVectors,
        metadatas,
        documents
    });
    console.log('Indexed to ChromaDB successfully.');
};

const queryDocuments = async (query, nResults = 3) => {
    const collection = await getOrCreateCollection();
    const queryEmbedding = await embeddings.embedQuery(query);

    const result = await collection.query({
        queryEmbeddings: [queryEmbedding],
        nResults
    });

    if (!result.documents || !result.documents[0]) return "No relevant documents found.";
    return result.documents[0].join('\n\n');
};

const listDocuments = async () => {
    try {
        const collection = await getOrCreateCollection();
        const response = await collection.get();
        
        // Extract unique documents based on metadata name
        const seen = new Set();
        const docs = [];
        
        if (response.metadatas) {
            response.metadatas.forEach((meta, i) => {
                if (meta && meta.name && !seen.has(meta.name)) {
                    seen.add(meta.name);
                    docs.push({
                        id: response.ids[i],
                        name: meta.name,
                        type: meta.type || 'unknown',
                        uploaded: new Date().toISOString().split('T')[0], // Simplified
                        size: 'N/A' // Chroma doesn't store file size by default
                    });
                }
            });
        }
        
        return docs;
    } catch (err) {
        console.error('ChromaDB Get Error:', err);
        return [];
    }
};

module.exports = {
    addDocuments,
    queryDocuments,
    listDocuments
};
