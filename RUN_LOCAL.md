# Run Locally (Fresh Start)

This repo has:
- Backend API: `backend/` (Express) on `http://localhost:5000`
- Frontend UI: `frontend/` (Vite/React) on `http://localhost:5173`

## 1) Kill running dev servers (fresh)

Run in PowerShell from the repo root (`c:\Users\HP\OneDrive\Desktop\aimui`):

```powershell
$pids = (Get-NetTCPConnection -State Listen -LocalPort 5000,5173 |
  Select-Object -ExpandProperty OwningProcess -Unique)
if ($pids) { $pids | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue } }
```

Notes:
- `8000` is ChromaDB (optional - run below only if needed)
- `11434` is Ollama (optional - run below only if needed)

Kill Chroma (port 8000), if required:

```powershell
$pids = (Get-NetTCPConnection -State Listen -LocalPort 8000 |
  Select-Object -ExpandProperty OwningProcess -Unique)
if ($pids) { $pids | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue } }
```

Kill Ollama (port 11434), if required:

```powershell
$pids = (Get-NetTCPConnection -State Listen -LocalPort 11434 |
  Select-Object -ExpandProperty OwningProcess -Unique)
if ($pids) { $pids | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue } }
```

## Start ChromaDB (needed for Knowledge upload)

If you don’t already have Chroma running on `http://localhost:8000`, start it with Docker:

```powershell
docker run -d --name chroma \
  -p 8000:8000 \
  -e ANONYMIZED_TELEMETRY=FALSE \
  chromadb/chroma:0.5.0
```

Health check (should return a success JSON):
```powershell
curl http://localhost:8000/api/v1/heartbeat
```

If you don’t have Docker installed, you can start Chroma via the CLI instead:

```powershell
pip install chromadb
chroma run --host localhost --port 8000 --path ./chroma-data
```

Then verify:
```powershell
curl http://localhost:8000/api/v1/heartbeat
```

## 2) Start backend

```powershell
cd backend
npm install
node server.js
```

## 3) Start frontend

In a new terminal:

```powershell
cd ..\frontend
npm install
npm run dev -- --port 5173
```

Then open: `http://localhost:5173`

## API base URL

Frontend defaults to `http://localhost:5000`.
If you run backend on a different host/port, set `VITE_API_BASE_URL` in the frontend environment.

