# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Students and young adults (about 17-30) who journal on their phone or laptop between classes or at night. They want a private place to record moods and thoughts, and they dislike clinical wellness apps.

## Product Purpose
MindTrack lets people privately record moods and journal entries, then turns those records into understandable, explainable patterns and CBT-inspired reflection prompts. Success is a user who checks in daily and understands their own patterns better. It is a self-reflection tool, not a diagnosis or therapy.

## Positioning
Explainable, user-controlled reflection built only from the user's own journal data. Entries are encrypted before they are saved, and insights say why they were generated.

## Operating Context
Flask + Jinja app (SQLAlchemy, SQLite locally, PostgreSQL in production) deployed on Google Cloud Run behind Firebase Hosting. Pages: landing, login/register, dashboard (mood picker, mood journey chart, recent moments), journal, insights, reports (counselor PDF), profile, and the Mindy assistant panel.

## Capabilities and Constraints
- 1-5 mood scale with optional emotion labels and context tags.
- TextBlob sentiment, theme detection, weekly reflections, PDF counselor report.
- Frontend change is templates and CSS only: routes, Jinja logic, form fields and JS hooks (selectMood, toggleEmotion, mindy, chart) must keep working.
- Landing page must lead with understanding the product; sign-up is the secondary action.
- Proof is a mix: true product facts are stated plainly; anything not yet real (testimonials, user counts) is a clearly marked slot for the team to fill, never invented.

## Brand Commitments
Name "MindTrack"; tagline "Better Mind + Brighter You" exists. Binding visual direction from the owner: neo-brutalism combined with line art, expressing "what my mind thinks, I'm doing".

## Evidence on Hand
No testimonials, user counts or benchmarks exist. Real facts: Fernet encryption of entries, sentiment analysis, explainable insights, counselor report, Mindy assistant, 1-5 mood scale.

## Product Principles
1. Private by default, and say so plainly.
2. Reflection over dependence: the user's own data, explained.
3. Never clinical: no diagnosis, no medical claims.
4. Low friction: a check-in takes seconds.

## Accessibility & Inclusion
Sensitive content: avoid alarming copy and harsh colour semantics for low moods. Keep strong contrast and visible focus states.
