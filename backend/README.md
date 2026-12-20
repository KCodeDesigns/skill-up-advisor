# Skill-Up Advisor – Backend

The backend service for **Skill-Up Advisor**, responsible for processing user profiles, constructing AI prompts, communicating with the Groq LLM API, and returning personalized learning roadmaps.

Built using Node.js and Express.js.

##  Features

- REST API endpoints for AI interactions.
- Accepts user career profiles from the frontend.
- Validates incoming profile data.
- Dynamically constructs prompts using user skills, interests, experience level, and career goals.
- Integrates with Groq's OpenAI-compatible API.
- Generates AI-powered career gap analysis.
- Generates personalized skill recommendations.
- Generates structured four-week learning roadmaps.
- Returns structured JSON responses to the frontend.
- Centralized AI service logic.

##  Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | Backend web framework |
| JavaScript | Backend application logic |
| OpenAI SDK | Client for Groq's OpenAI-compatible API |
| Groq API | LLM inference |
| dotenv | Environment variable management |
| CORS | Cross-origin communication |

##  Project Structure

```text
backend/
│
├── routes/
│   └── ai.routes.js
│
├── services/
│   ├── ai.service.js
│   └── prompt-builder.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

*Adjust the structure to match your actual files.*

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- Groq API key

### 1. Clone the repository

```bash
git clone https://github.com/KCodeDesigns/skill-up-advisor.git
```

### 2. Navigate to the backend directory

```bash
cd skill-up-advisor/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend directory.

```env
GROQ_API_KEY=your_groq_api_key
PORT=3000
```

Get your API key from:

https://console.groq.com/

**Important:** Never commit your actual `.env` file or API key to GitHub.

### 5. Start the backend

For development with automatic server restarts:

```bash
npm run dev
```

For normal execution:

```bash
npm start
```

The backend will run at:

http://localhost:3000

##  API Endpoints

### 1. Health Check

```http
GET /api/health
```

Checks whether the backend server is running.

### 2. Generate AI Roadmap

```http
POST /api/ai/roadmap
```

Generates a personalized learning roadmap based on the user's profile.

#### Request Body

```json
{
  "skills": [
    "JavaScript",
    "Angular",
    "Node.js"
  ],
  "interests": [
    "Artificial Intelligence",
    "Backend Development",
    "System Design"
  ],
  "careerGoal": "AI / ML Engineer",
  "experienceLevel": "Intermediate",
  "weeklyStudyHours": 10
}
```

#### Response Structure

```json
{
  "success": true,
  "roadmap": {
    "careerGapAnalysis": "Analysis of skills required to reach the career goal.",
    "recommendedSkills": [
      {
        "name": "Python",
        "reason": "Important for AI and ML development.",
        "priority": "High"
      }
    ],
    "weeklyRoadmap": [],
    "finalProject": {},
    "nextSteps": []
  }
}
```

*The response above is illustrative. Actual content is generated dynamically by the LLM.*

##  AI Integration Architecture

The backend follows a simple separation of responsibilities:

1. **Routes:** Receive HTTP requests and return API responses.
2. **Validation:** Check the incoming user profile.
3. **Prompt Builder:** Constructs a personalized prompt using profile information.
4. **AI Service:** Sends the prompt to the Groq API.
5. **Response Processing:** Parses the AI-generated JSON.
6. **API Response:** Sends the structured roadmap back to the frontend.

### Request Flow

```text
Angular Frontend
       |
       v
Express API Routes
       |
       v
Profile Validation
       |
       v
Prompt Builder
       |
       v
AI Service
       |
       v
Groq LLM API
       |
       v
JSON Response Processing
       |
       v
Angular Frontend
```

##  API Testing

The endpoints can be tested using Bruno or Postman.

For roadmap generation:

- Method: POST
- URL: `http://localhost:3000/api/ai/roadmap`
- Header: `Content-Type: application/json`

##  Future Enhancements

- Integration of real-time technology trends.
- Improved AI response validation.
- More detailed learning-hour recommendations.
- Persistent user profiles.
- Learning progress tracking.
- Improved error handling and API observability.

---
