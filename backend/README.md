# AI Agent Builder - Backend

This is the backend for the AI Agent Builder platform, powered by Node.js, Express, LangChain, and Ollama.

## Features
- **AI Agent Creator**: Converts plain English descriptions into structured workflow JSON.
- **Persistent Memory**: Stores agents and execution logs in PostgreSQL (via Sequelize).
- **Knowledge Base RAG**: Support for PDF, DOCX, and TXT upload and semantic search using ChromaDB.
- **REST APIs**: Easy integration with any frontend.

## Prerequisites
- **Node.js**: v18+
- **PostgreSQL**: Local or hosted URI (Neon recommended).
- **Ollama**: Running with `llama3` model.
- **ChromaDB**: Running locally or as a service.

## Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment**:
   Create a `.env` file in the root directory (see `.env.example` or use the provided one).
   ```env
   PORT=5000
   DATABASE_URL=postgresql://<user>:<password>@<host>:5432/agent-builder?sslmode=require
   OLLAMA_BASE_URL=http://localhost:11434
   CHROMA_URL=http://localhost:8000
   ```

3. **Start the Server**:
   ```bash
   node server.js
   ```

## API Endpoints

### Agents
- `GET /api/agents` - Get all agents.
- `POST /api/agents` - Create a new agent (Prompt -> Workflow).
- `POST /api/agents/:id/run` - Execute an agent workflow.

### Knowledge Base
- `POST /api/knowledge/upload` - Upload PDF/DOCX/TXT for indexing.
- `POST /api/knowledge/query` - Query the knowledge base with RAG.
