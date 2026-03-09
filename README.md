# Teach & Learn

**A peer-to-peer platform for knowledge exchange**

![Python](https://img.shields.io/badge/Python-3.11-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi&logoColor=white)
![Strawberry GraphQL](https://img.shields.io/badge/Strawberry_GraphQL-0.248-E10098?logo=graphql&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?logo=mongodb&logoColor=white)

Teach & Learn connects people who want to share skills. Post what you want to learn, and the platform's aggregation pipeline matches you with nearby users who can teach it — and vice versa. Supports both online and in-person meetups with geospatial search.

## Architecture

```mermaid
graph LR
    Client["React + Vite"] -->|GraphQL| API["FastAPI + Strawberry"]
    API --> DB["MongoDB"]
    DB -->|Geo Aggregation| DB
```

## Features

- **Learning Requests** — Create requests describing what you want to learn, tagged with skills
- **Smart Matching** — 8-stage MongoDB aggregation pipeline matches learners with teachers based on skills and location
- **Geospatial Search** — Find learning partners within a 100km radius using MongoDB 2dsphere indexes
- **Tag System** — Flexible skill tagging for both user profiles and learning requests
- **User Profiles** — Detailed profiles with skills, location, contact info, and avatar
- **Like System** — Express interest in other users' profiles
- **Online & Offline** — Mark learning requests as online or location-based for in-person meetups
- **Google Maps** — Interactive maps for selecting and viewing meetup locations
- **Dark/Light Theme** — Full theme support with system preference detection
- **Full Test Suite** — Comprehensive tests with pytest-asyncio and mongomock

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React 18, TypeScript, Vite 6, Apollo Client, Redux Toolkit, Tailwind CSS, Radix UI, Google Maps |
| **Backend** | FastAPI, Strawberry GraphQL, Beanie ODM, Pydantic, PyJWT |
| **Database** | MongoDB with 2dsphere geospatial indexes |
| **Auth** | JWT tokens, bcrypt password hashing |
| **Testing** | pytest, pytest-asyncio, mongomock-motor |
| **DevOps** | Docker, Docker Compose |

## Screenshots

> _Screenshots coming soon_

## Getting Started

### Prerequisites

- Python 3.11+ with [Poetry](https://python-poetry.org/)
- Node.js 18+
- Docker & Docker Compose

### 1. Start infrastructure

```bash
docker compose up -d
```

This starts MongoDB.

### 2. Backend setup

```bash
cd backend
cp .env.example .env
# Fill in your secrets

poetry install
uvicorn app.main:app --reload --port 8000
```

The GraphQL API will be available at `http://localhost:8000/graphql`.

### 3. Frontend setup

```bash
cd frontend
cp .env.example .env
# Fill in API URL and Google Maps key

npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### 4. Run tests

```bash
cd backend
pytest
```

## Matching Algorithm

The matching pipeline uses an 8-stage MongoDB aggregation:

```mermaid
graph TD
    A["1. Filter by skill tags"] --> B["2. Exclude self"]
    B --> C["3. Geo-filter (100km radius)"]
    C --> D["4. Lookup user profiles"]
    D --> E["5. Match online/offline preference"]
    E --> F["6. Score by tag overlap"]
    F --> G["7. Sort by relevance"]
    G --> H["8. Paginate results"]
```

## API Overview

**Key operations:**

| Domain | Operations |
|--------|-----------|
| **Auth** | `register`, `login`, `refreshTokens` |
| **Users** | `getUser`, `updateUser`, `likeUser`, `getSelf` |
| **LRequests** | `createLRequest`, `updateLRequest`, `deleteLRequest`, `respondToLRequest` |
| **Tags** | `getTags`, `searchTags` |
| **Matching** | `findMatches` (aggregation pipeline) |

## Project Structure

```
teach-and-learn/
├── docker-compose.yml          # Local dev infrastructure
├── backend/
│   ├── app/
│   │   ├── config.py           # Environment configuration
│   │   ├── main.py             # FastAPI entry point
│   │   ├── models/             # Beanie ODM models (User, LRequest, Tag)
│   │   ├── repositories/       # Data access with MongoDB aggregation
│   │   ├── services/           # Business logic
│   │   ├── graphql/
│   │   │   ├── mutations/      # User, LRequest mutations
│   │   │   ├── queries/        # User, LRequest, Tag queries
│   │   │   ├── types/          # GraphQL output types
│   │   │   └── schema.py
│   │   ├── utils/              # Auth, DB, logging helpers
│   │   └── validation/         # Phone, email, ObjectId validators
│   ├── tests/                  # Full test suite
│   │   ├── repositories/
│   │   ├── services/
│   │   └── validations/
│   └── pyproject.toml
└── frontend/
    ├── src/
    │   ├── pages/              # Page components
    │   │   ├── HomePage/
    │   │   ├── User/           # Login, Register, Profile
    │   │   └── LRequest/       # Create, Edit, View requests
    │   ├── components/         # Reusable UI (Navbar, Layout, Theme)
    │   ├── apollo/             # Apollo Client config
    │   ├── store/              # Redux store
    │   └── hooks/              # Custom React hooks
    └── package.json
```
