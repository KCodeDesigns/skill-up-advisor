# Skill-Up Advisor – Frontend

The frontend application for **Skill-Up Advisor**, an AI-powered career development assistant that generates personalized technical learning roadmaps based on users' existing skills, interests, experience level, and career goals.

Built using Angular 21 and TypeScript.

##  Features

- User profile form to capture existing technical skills and interests.
- Career goal selection.
- Experience level selection.
- Weekly study hours input.
- Integration with the backend REST API.
- Displays AI-generated career gap analysis.
- Displays personalized skill recommendations with priority levels.
- Displays a structured four-week learning roadmap.
- Presents practical exercises and final project recommendations.

##  Technology Stack

| Technology | Purpose |
|---|---|
| Angular 21 | Frontend framework |
| TypeScript | Application logic and type safety |
| Angular Material | UI components |
| Angular CDK | UI utilities |
| HTML / SCSS | Structure and styling |
| RxJS | Asynchronous API communication |

##  Project Structure

```text
frontend/
│
├── public/
│
├── src/
│   └── app/
│       ├── components/
│       │   └── profile/
│       ├── models/
│       │   ├── user-profile.model.ts
│       │   └── roadmap.model.ts
│       ├── services/
│       │   └── ai.service.ts
│       ├── app.config.ts
│       ├── app.routes.ts
│       └── app.component.ts
│
├── angular.json
├── package.json
└── README.md
```


## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- Angular CLI (optional, if using the npm scripts)

### 1. Clone the repository

```bash
git clone https://github.com/KCodeDesigns/skill-up-advisor.git
```

### 2. Navigate to the frontend directory

```bash
cd skill-up-advisor/frontend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm start
```

The Angular application will be available at:

http://localhost:4200

## 🔗 Backend Integration

The frontend communicates with the Node.js backend through REST APIs.

The backend is expected to run at:

http://localhost:3000

The AI roadmap generation endpoint is:

```http
POST /api/ai/roadmap
```

The frontend sends the user's profile as JSON and receives a structured AI-generated roadmap.

##  Application Flow

1. User enters their technical profile.
2. Angular validates the profile.
3. The profile is sent to the backend using the AI service.
4. The backend communicates with the Groq LLM API.
5. The generated roadmap is returned to Angular.
6. The frontend displays the recommendations and weekly learning plan.

##  Production Build

To generate a production build:

```bash
npm run build
```

##  Testing

Run the configured test command:

```bash
npm test
```

##  Future Enhancements

- Improved roadmap visualization.
- Learning progress tracking.
- Estimated learning hours for each skill.
- Responsive dashboard enhancements.
- Technology trend-based recommendations.

---
