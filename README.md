# Regional Trend Content Studio

A web app for exploring sample trends by region, category, and audience, comparing regions, and saving content ideas.

## Features

- Filter trends by region, category, audience, and keyword.
- Compare trends across two regions.
- View sample hooks, captions, formats, and hashtags.
- Save ideas and filter presets in browser local storage.
- Export saved ideas as a text file.

## Technology

- Frontend: HTML, CSS, and JavaScript.
- Backend: Python and FastAPI.
- Data: Sample data only. Live trend sources and AI generation are not connected.
- Storage: Browser local storage; no database is configured.

## Run locally

Use Python 3.10 or newer. Start each server in a separate terminal from the project root.

Frontend:

```text
python -m http.server 4173
```

Open `http://127.0.0.1:4173`.

Backend:

```text
python -m venv .venv
.venv\Scripts\activate
python -m pip install -r backend\requirements.txt
cd backend
python -m uvicorn app.main:app --reload
```

The API runs at `http://127.0.0.1:8000`. Interactive API documentation is at `http://127.0.0.1:8000/docs`.

The frontend uses its built-in sample data by default. Keyword search and filters run in the browser, so typing updates results without requiring the API server. The Search button and Enter key apply the search immediately.

To use the local API, set `TrendConfig.API_CONFIG` in `config.js` to:

```js
{
  mode: 'live',
  baseUrl: 'http://127.0.0.1:8000',
  endpoint: '/trends'
}
```

API endpoints:

- `GET /trends` — optional `region`, `category`, `audience`, and `search` filters.
- `GET /regions` — supported regions.
- `GET /health` — API status.

## Deploy to Vercel

The root `requirements.txt`, `api/index.py`, and `vercel.json` configure the API deployment. Import the repository in Vercel and deploy from the project root.

For the deployed frontend to use the deployed API, set `mode` to `live` and `endpoint` to `/api/trends` in `config.js`. Keep `baseUrl` empty so requests use the same domain.

## Missing features

- Live Google Trends, YouTube, Reddit, or news data.
- AI-generated content and an AI provider key.
- Persistent database storage and automated frontend tests.

