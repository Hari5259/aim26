# Docker Deployment Guide

This project is now ready to be moved to any laptop with Docker installed. Follow these steps to set up the entire stack (including AI models and Database) on a new machine.

## Prerequisites

On the new laptop (your friend's laptop), make sure you have:
1.  **Docker Desktop** (or Docker Engine + Docker Compose) installed.
2.  (Optional) **NVIDIA Container Toolkit** if they have a GPU and want hardware acceleration.

## Setup Steps

1.  **Copy the project folder** to the new laptop.
2.  **Open a terminal** (PowerShell or Command Prompt) in the project root folder.
3.  **Start the entire stack**:
    ```bash
    docker-compose up -d --build
    ```
    *This will build the frontend/backend and pull icons for Postgres, Chroma, and Ollama.*

4.  **Initialize the AI Models**:
    Since the Ollama container starts empty, you need to pull the models required for chat and embeddings:
    ```bash
    # Pull llama3 for chat
    docker exec -it agentforge_ollama ollama pull llama3
    
    # Pull qwen2:0.5b for embeddings
    docker exec -it agentforge_ollama ollama pull qwen2:0.5b
    ```

5.  **Access the Platform**:
    Open your browser and go to:
    - **Frontend UI**: `http://localhost:5173`
    - **Backend API**: `http://localhost:5000`

## Container Management

- **Stop everything**: `docker-compose down`
- **View logs**: `docker-compose logs -f`
- **Reset Database**: `docker-compose down -v` (Caution: this deletes all data)

## GPU Acceleration (Important)

If your friend has an NVIDIA GPU, uncomment the `deploy` section in `docker-compose.yml` under the `ollama` service to enable CUDA support inside the container.
