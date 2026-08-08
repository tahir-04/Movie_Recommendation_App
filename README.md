🎬 AI-Powered Movie Recommendation App

An AI-powered movie discovery platform that helps users search movies, explore ratings, manage personal watchlists, receive intelligent movie recommendations, and analyze audience sentiment using Generative AI.

The application integrates **TMDB API** for movie data and **Groq LLM API** for AI-powered recommendations and review sentiment analysis.

---

# 📌 Project Overview

Finding movies based on personal preferences can be difficult due to the massive amount of available content.

This project solves that problem by combining:

- Movie data retrieval
- User watchlist management
- AI-powered recommendations
- Natural language sentiment analysis

into a single modern web application.

Users can:

- Search thousands of movies
- View movie information and ratings
- Save movies to a watchlist
- Generate personalized AI recommendations
- Understand audience opinions through AI sentiment analysis

---

# ✨ Features

## 🎥 Movie Discovery

- Search movies using TMDB API
- View:
  - Movie posters
  - Ratings
  - Release year
  - Genres
  - Overview
  - Runtime

---

## ⭐ Rating Display

- Displays TMDB movie ratings
- Provides a quick understanding of movie popularity

---

## ❤️ Watchlist Management

Users can:

- Add movies to watchlist
- Remove movies
- View saved movies anytime

---

# 🤖 AI-Powered Features

## 🎯 AI Movie Recommendations

Using Groq LLM:

The application generates personalized recommendations based on:

- Movie title
- Genre
- Overview
- Rating
- Release information


Example:


Input:
Interstellar

AI Output:

Inception
Arrival
The Martian

Reason:
Recommended because of similar sci-fi themes,
space exploration, and emotional storytelling.


---

## 📊 AI Sentiment Analysis

The system analyzes movie reviews and generates:

- Positive sentiment percentage
- Neutral sentiment percentage
- Negative sentiment percentage
- Overall audience summary


Example:


Positive: 80%

Neutral: 10%

Negative: 10%

Summary:
Viewers appreciated the visuals and performances,
while some criticized pacing.


---

# 🏗️ System Architecture


            User
             |
             |
    React Frontend
             |
             |
      FastAPI Backend
             |
    -----------------
    |               |
    |               |
 TMDB API       Groq LLM API
    |               |
    |               |

Movie Data AI Processing


---

# 🛠️ Tech Stack

## Frontend

| Technology | Purpose |
|------------|---------|
| React | UI Development |
| TypeScript | Type Safety |
| Tailwind CSS | Styling |
| React Router | Navigation |
| React Query | Server State Management |
| Axios | API Communication |
| React Icons | UI Icons |


---

## Backend

| Technology | Purpose |
|------------|---------|
| Python | Backend Development |
| FastAPI | REST API Framework |
| SQLite | Database |
| SQLAlchemy | Database Management |
| Pydantic | Data Validation |
| HTTPX | API Requests |


---

## AI & External APIs

| Service | Purpose |
|---------|---------|
| TMDB API | Movie Information |
| Groq API | Generative AI |
| Llama 3.3 Model | Recommendations & Sentiment Analysis |


---

# 📂 Project Structure



AI-Movie-Recommendation-App/

│
├── backend/
│
│ ├── app/
│ │
│ ├── api/
│ │ ├── movie_routes.py
│ │ ├── watchlist_routes.py
│ │ └── recommendation_routes.py
│ │
│ ├── services/
│ │ ├── tmdb_service.py
│ │ ├── watchlist_service.py
│ │ └── ai_service.py
│ │
│ ├── prompts/
│ │ ├── recommendation_prompt.py
│ │ └── sentiment_prompt.py
│ │
│ ├── config.py
│ └── main.py
│
│
├── frontend/
│
│ ├── src/
│ │
│ ├── api/
│ │
│ ├── components/
│ │
│ ├── hooks/
│ │
│ ├── pages/
│ │
│ └── types/
│
│
├── screenshots/
│
├── README.md
└── .gitignore


---

# 🚀 Installation & Setup


## Prerequisites

Install:

- Python 3.11+
- Node.js 18+
- npm


---

# Backend Setup


Navigate:

```bash
cd backend

Create virtual environment:

python -m venv venv

Activate environment:

Windows:

venv\Scripts\activate

Install dependencies:

pip install -r requirements.txt

Create .env file:

TMDB_API_KEY=your_tmdb_api_key

GROQ_API_KEY=your_groq_api_key

GROQ_MODEL=llama-3.3-70b-versatile


Run backend:

uvicorn app.main:app --reload

Backend runs at:

http://127.0.0.1:8000

API Documentation:

http://127.0.0.1:8000/docs
Frontend Setup

Navigate:

cd frontend

Install packages:

npm install

Start development server:

npm run dev

Frontend runs at:

http://localhost:5173
🔌 API Endpoints
Movie Search
GET /movies/search/{query}

Search movies using TMDB.

Movie Details
GET /movies/{movie_id}

Returns complete movie information.

Watchlist

Add movie:

POST /watchlist

Get watchlist:

GET /watchlist

Delete movie:

DELETE /watchlist/{movie_id}
AI Recommendation
POST /recommendations/{movie_id}

Generates AI movie recommendations.

Sentiment Analysis
POST /sentiment/{movie_id}

Analyzes movie reviews using Groq AI.

🖥️ Application Screenshots
Home Page

Movie Details

Watchlist

AI Recommendations

Sentiment Analysis

🎯 Evaluation Criteria Coverage
Requirement	Implementation
Movie Search	TMDB API Integration
Display Ratings	TMDB Rating Data
Watchlist Management	SQLite Database
AI Recommendations	Groq LLM
Sentiment Analysis	Groq LLM + Review Processing
Frontend Skills	React + TypeScript + Tailwind
API Integration	REST APIs
🔒 Security Notes
API keys are stored using environment variables
.env files are excluded from version control
Sensitive credentials are never exposed