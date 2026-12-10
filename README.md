# MindTrack

**A private, explainable mood journal.** Record how you feel, write what happened, and see the patterns in your own entries, with the reason behind every insight.

[![License: MIT](https://img.shields.io/badge/License-MIT-141414.svg)](LICENSE)
![Python](https://img.shields.io/badge/python-3.11%2B-141414)
![Flask](https://img.shields.io/badge/flask-3.0-141414)

**Live demo:** <https://mindtrack-beige.vercel.app>

![MindTrack landing page](docs/screenshots/landing.png)

> MindTrack is a self-reflection and journaling tool. It is **not** a medical device, does not diagnose, and is not a substitute for professional care or crisis support.

## What it does

| Area | Details |
|---|---|
| **Check-ins** | Pick a mood on a 1 to 5 scale, add up to three feelings and optional context tags. |
| **Journal** | Write entries, search and filter history, edit or delete your own entries. |
| **Private by design** | Entry text, reflections and Mindy chats are encrypted with Fernet before they are saved. |
| **Explainable insights** | TextBlob sentiment, theme detection, and plain-language statements such as "entries mentioning *X* had a lower average mood", with the numbers shown. |
| **Reflection prompts** | CBT-inspired prompts based on your recent entries. |
| **Mindy** | A rule-based reflection companion with no external AI service. |
| **Counselor report** | A PDF summary you choose to generate and share. Nothing is sent automatically. |

## Screenshots

All screenshots use sample data.

| Dashboard | Insights |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Insights](docs/screenshots/insights.png) |
| **Journal history** | **New entry** |
| ![Journal history](docs/screenshots/journal-history.png) | ![New entry](docs/screenshots/journal-create.png) |

**Reports**

![Reports](docs/screenshots/reports.png)

**Mobile**

| Landing | Dashboard |
|---|---|
| <img src="docs/screenshots/landing-mobile.png" width="300" alt="Landing on mobile"> | <img src="docs/screenshots/dashboard-mobile.png" width="300" alt="Dashboard on mobile"> |

## Tech stack

- **Backend:** Python, Flask, SQLAlchemy, Flask-WTF (CSRF)
- **Database:** SQLite locally, PostgreSQL in production
- **NLP:** TextBlob
- **Encryption:** `cryptography` (Fernet)
- **Reports:** ReportLab
- **Frontend:** Jinja templates, hand-written CSS and vanilla JavaScript, Chart.js for the mood chart
- **Tests:** pytest
- **Production:** Gunicorn, Docker, Google Cloud Run behind Firebase Hosting

## Getting started

Requirements: Python 3.11 or newer.

```bash
git clone https://github.com/TashStack-18/mindtrack.git
cd mindtrack

python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
```

Fill in `.env`:

```bash
# Generate an encryption key
python -c "from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())"
# Generate a session secret
python -c "import secrets; print(secrets.token_hex(32))"
```

Put the first value in `MINTRACK_ENCRYPTION_KEY` and the second in `SECRET_KEY`. Keep the encryption key safe: entries cannot be decrypted without it.

```bash
mkdir -p instance
flask --app run:app run --port 5050 --debug
```

Open <http://127.0.0.1:5050>. Port 5000 is often taken by AirPlay on macOS, so these steps use 5050.

**Troubleshooting**

- `psycopg-binary` fails to install on a very new Python version: it is only needed for PostgreSQL in production, so you can remove that line locally and keep using SQLite.
- "unable to open database file": create the `instance/` folder (`mkdir -p instance`) or set `DATABASE_URL`.

## Running the tests

```bash
pytest -q
```

## Project structure

```
app/
  models/       SQLAlchemy models (users, journal entries, themes, reports, Mindy)
  routes/       Flask blueprints (auth, dashboard, journal, insights, reports, mindy)
  services/     Sentiment, insights, themes, reflections, encryption, reports
  templates/    Jinja templates and partials
  static/       CSS, JavaScript and images
tests/          pytest suite
scripts/        Maintenance and migration scripts
run.py          Application entry point
```

## Design

The interface uses a neo-brutalist, line-art style: thick ink borders, hard offset shadows, flat mood colours and monoline SVG illustration. Fonts are Bricolage Grotesque, Martian Mono and Caveat. Design tokens live at the top of `app/static/css/style.css`.

The landing page contains three clearly marked placeholder slots (a student quote, a usage figure and counselor feedback). Replace them with real content before sharing publicly; nothing in them is real.

## Deployment

Production runs on Google Cloud Run (Gunicorn) behind Firebase Hosting, with Cloud SQL PostgreSQL. See [DEPLOYMENT.md](DEPLOYMENT.md) for the full guide.

Key environment variables:

| Variable | Purpose |
|---|---|
| `SECRET_KEY` | Signs sessions |
| `MINTRACK_ENCRYPTION_KEY` | Fernet key. Must be the same key as the data it reads |
| `DATABASE_URL` | Database connection string (PostgreSQL in production) |
| `MINDTRACK_ENV` | Set to `production` to enable secure cookies |

## Privacy and limits

- Entry text, reflections and Mindy chats are encrypted at rest. Mood scores, feelings and titles are stored unencrypted so charts and search work.
- Insights are descriptive statistics over your own entries, not clinical assessments.
- If you are in crisis, contact local emergency services or a crisis line.

## Contributing

1. Create a branch from `main`.
2. Make your change with tests where it makes sense.
3. Run `pytest -q`.
4. Open a pull request describing what changed and why.

## License

Released under the [MIT License](LICENSE).
