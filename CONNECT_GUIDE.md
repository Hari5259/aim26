# Quick Fix: Connect via PostgreSQL (Neon)

If your local PostgreSQL isn't starting, use Neon (free) for quick setup. It takes a few minutes.

1.  **Create a Free Project**: Go to [Neon](https://neon.tech/) and sign up.
2.  **Get Connection String**:
    - Copy the PostgreSQL connection string for your database (it will look like `postgresql://...`).
3.  **Update `.env`**:
    - Replace the `DATABASE_URL` line in `backend/.env` with your copied string.
    - **Important**: Replace `<password>` in the string with your actual database user password.

```env
PORT=5000
DATABASE_URL=postgresql://your_user:your_password@ep-xxxxx.us-east-1.aws.neon.tech/neondb?sslmode=require
OLLAMA_BASE_URL=http://localhost:11434
CHROMA_URL=http://localhost:8000
```

4.  **Restart Backend**:
    ```bash
    cd backend
    node server.js
    ```
