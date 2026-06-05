# AI Resume Tailor — Backend

FastAPI backend for the AI Resume Tailor app. Uses OpenAI to tailor resumes and Supabase Postgres for persistence.

## Requirements

- Python 3.12
- Supabase project with Postgres
- OpenAI API key

## Setup

### 1. Install Python 3.12 (Windows)

If `python` or `pip` is not recognized, Python is not installed yet.

**Option A — Official installer (recommended)**

1. Download Python 3.12 from [https://www.python.org/downloads/](https://www.python.org/downloads/)
2. Run the installer
3. Check **“Add python.exe to PATH”** at the bottom of the first screen
4. Click **Install Now**

**Option B — winget**

```powershell
winget install Python.Python.3.12
```

Close and reopen your terminal after installing, then verify:

```powershell
python --version
python -m pip --version
```

On Windows, prefer `python -m pip` instead of `pip` directly.

### 2. Backend environment

From the repository root:

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment:

**Windows (PowerShell)**

```powershell
.\.venv\Scripts\Activate.ps1
```

**macOS / Linux**

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
python -m pip install -r requirements.txt
```

### Supabase database

1. Create a project at [https://supabase.com](https://supabase.com).
2. Open **SQL Editor** and run the schema in [`supabase/schema.sql`](./supabase/schema.sql).
3. Copy [`/.env.example`](./.env.example) to `.env` and fill in your credentials:

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
OPENAI_API_KEY=your-openai-api-key
OPENAI_MODEL=gpt-4o-mini
```

Find Supabase values under **Project Settings → API**:

- **URL** → `SUPABASE_URL`
- **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` (keep this secret; backend only)

Set `OPENAI_API_KEY` from your [OpenAI dashboard](https://platform.openai.com/api-keys). Optional `OPENAI_MODEL` defaults to `gpt-4o-mini`.

Do not commit `.env` or hardcode secrets in code.

### Troubleshooting: `pyiceberg` wheel build fails

Newer `supabase` releases pull in `pyiceberg`, which requires **Microsoft C++ Build Tools** on Windows and often fails on Python 3.14.

This project pins `supabase` to `2.10.x` in `requirements.txt` to avoid that dependency. If you still see the error:

```powershell
python -m pip install -r requirements.txt
```

Or install packages manually:

```powershell
python -m pip install fastapi "uvicorn[standard]" python-dotenv openai "supabase==2.10.0"
```

For best compatibility, use **Python 3.12** (see `.python-version`) instead of 3.14.

## Run the server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at [http://localhost:8000](http://localhost:8000).

Interactive docs: [http://localhost:8000/docs](http://localhost:8000/docs)

## Endpoints

### `GET /health`

Health check.

**Response**

```json
{
  "status": "ok"
}
```

### `POST /generate`

Generate a tailored resume result with OpenAI, save it to Supabase, and return the result.

**Request body**

```json
{
  "resume": "Your resume text...",
  "jobDescription": "Job description text..."
}
```

**Response**

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "bulletPoints": [
    "Led initiatives that strengthened ..."
  ],
  "matchScore": 72,
  "analysis": "Solid foundation with room to tailor further..."
}
```

### `GET /history`

List saved generations, newest first.

**Response**

```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "matchScore": 72,
    "createdAt": "2026-06-03T12:00:00Z",
    "resumePreview": "Built React apps with TypeScript...",
    "jobDescriptionPreview": "Looking for React and TypeScript experience..."
  }
]
```

### `GET /history/{id}`

Fetch a single saved generation by UUID.

**Response**

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "resumeText": "Full resume text...",
  "jobDescription": "Full job description...",
  "tailoredBullets": ["..."],
  "matchScore": 72,
  "analysis": "Solid foundation with room to tailor further...",
  "createdAt": "2026-06-03T12:00:00Z"
}
```

## CORS

CORS is enabled for the local Next.js frontend:

- `http://localhost:3000`
- `http://127.0.0.1:3000`

## Quick test

With the server running:

```bash
curl http://localhost:8000/health
```

```bash
curl -X POST http://localhost:8000/generate \
  -H "Content-Type: application/json" \
  -d "{\"resume\":\"Built React apps with TypeScript\",\"jobDescription\":\"Looking for React and TypeScript experience\"}"
```

```bash
curl http://localhost:8000/history
```

```bash
curl http://localhost:8000/history/550e8400-e29b-41d4-a716-446655440000
```

## Project structure

```text
backend/
├── app/
│   ├── main.py           # FastAPI app and routes
│   ├── schemas.py        # Request/response models
│   ├── tailor_schema.py  # OpenAI structured output schema
│   ├── openai_tailor.py  # OpenAI generation logic
│   ├── mock_tailor.py    # Legacy mock (unused by /generate)
│   ├── config.py         # Environment variable loading
│   ├── db.py             # Supabase client
│   └── generations.py    # Persistence helpers
├── supabase/
│   └── schema.sql        # Postgres table definition
├── .env.example
├── requirements.txt
└── README.md
```
