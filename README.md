# Pulse Fitness Tracker

A responsive React + Django REST + PostgreSQL fitness tracker.

## Local setup

### Backend (from repository root)

```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:DJANGO_DEBUG="True"
$env:DB_NAME="fitness_tracker"
$env:DB_USER="postgres"
$env:DB_PASSWORD="YOUR_POSTGRES_PASSWORD"
$env:DB_HOST="localhost"
$env:DB_PORT="5432"
py manage.py migrate
py manage.py runserver
```

### Frontend (new terminal)

```powershell
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api` to Django at `http://localhost:8000`.

## Production deployment

### Backend on Render

1. Push this repository to GitHub.
2. In Render, create a Blueprint and select the repository (uses `render.yaml`).
3. Render provisions PostgreSQL and a Django web service.
4. Set `CORS_ALLOWED_ORIGINS` on the backend to your exact Vercel URL, e.g. `https://your-project.vercel.app` (no trailing slash).
5. Confirm `/api/healthcheck/` returns `{"status":"ok"}`.

### Frontend on Vercel

1. Import the same GitHub repository into Vercel.
2. Set Root Directory to `frontend`.
3. Build command: `npm run build`; Output Directory: `dist`.
4. Add Environment Variable `VITE_API_BASE_URL` = your Render backend URL, e.g. `https://pulse-fitness-api.onrender.com` (no `/api` suffix).
5. Deploy. If the Vercel URL changes, update backend `CORS_ALLOWED_ORIGINS` and redeploy the backend.

The frontend is installable as a Progressive Web App in supported browsers. API requests are never cached by the service worker.

## Important

- Never commit `.env`, database passwords, or production secret keys.
- The Render free web service sleeps after 15 minutes idle; its first request after sleep can take about a minute.
- Render free Postgres expires after 30 days and is deleted after a further 14-day upgrade grace period. Do not use it for durable user data; use a paid database or another persistent PostgreSQL provider for real use. Review current provider retention and pricing before storing important personal records.
