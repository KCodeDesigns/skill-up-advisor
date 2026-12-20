# AI Skill-Up Advisor 

An AI-powered career development assistant that generates personalized technical learning roadmaps based on a user's existing skills, interests, experience level, and career goals.

##  Project Overview

The goal of this project is to help software developers identify skill gaps and create a structured learning plan to achieve their career goals.

Users provide their technical profile, and the application uses a Large Language Model (LLM) to generate personalized recommendations and a four-week learning roadmap.

##  Features

- User profile creation with existing skills and interests.
- Career goal and experience-level selection.
- AI-powered career gap analysis.
- Personalized skill recommendations with priorities.
- Four-week structured learning roadmap.
- Practical coding exercises and project suggestions.
- Structured JSON responses from the AI backend.

##  Tech Stack

**Frontend**
- Angular
- TypeScript
- HTML / SCSS

**Backend**
- Node.js
- Express.js
- JavaScript

**AI Integration**
- Groq API
- LLM-based prompt engineering
- Structured JSON generation

##  Architecture

Angular Frontend → Node.js / Express Backend → Prompt Builder → Groq LLM API → Structured AI Response → Angular UI

##  Project Structure


skill-up-advisor/
│
├── frontend/
│   └── Angular application
│
├── backend/
│   ├── routes/
│   ├── services/
│   └── server.js
│
└── README.md


##  Getting Started

### Prerequisites

- Node.js and npm
- Git
- Groq API key

### 1. Clone the repository

```bash
git clone https://github.com/KCodeDesigns/skill-up-advisor.git
cd skill-up-advisor
```

### 2. Setup the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
GROQ_API_KEY=your_groq_api_key
PORT=3000
```

Start the backend in development mode:

```bash
npm run dev
```

Or start normally:

```bash
npm start
```

The backend will run on:

`http://localhost:3000`

### 3. Setup the frontend

Open a new terminal from the project root:

```bash
cd frontend
npm install
```

Start the Angular development server:

```bash
npm start
```

Open your browser:

`http://localhost:4200`

### 4. Build the frontend

To create a production build:

```bash
npm run build
```


##  What I'm Learning Through This Project

- Integrating LLM APIs into real-world applications.
- Prompt engineering and contextual AI responses.
- Designing frontend-to-backend communication.
- Structuring and validating AI-generated JSON.
- Building AI-powered applications using Angular and Node.js.

##  Project Status

This project is actively under development.

Planned improvements include:
- Technology trend analysis.
- More detailed learning-hour recommendations.
- Persistent user profiles.
- Learning progress tracking.
- Improved roadmap visualization.

##  Feedback

Suggestions, feedback, and contributions are welcome!


