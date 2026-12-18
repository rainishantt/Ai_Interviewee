# 🚀 PrepWise – AI Interview Platform

<p align="center">
  <b>Your Personal AI-Powered Interview Partner</b><br/>
  Practice interviews, improve your answers, and build confidence with AI.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-blue?logo=react" />
  <img src="https://img.shields.io/badge/Node.js-Backend-green?logo=node.js" />
  <img src="https://img.shields.io/badge/Express.js-API-black?logo=express" />
  <img src="https://img.shields.io/badge/Groq-AI-orange" />
  <img src="https://img.shields.io/badge/JavaScript-ES6-yellow?logo=javascript" />
</p>

---

## 📌 About the Project

**PrepWise** is an AI-powered interview preparation platform designed to help candidates prepare for technical and HR interviews.

It generates personalized interview questions based on the candidate's job role and experience level. Candidates can answer questions using text or voice, while AI evaluates their responses and provides meaningful feedback.

The platform creates an interactive interview experience that helps candidates identify their strengths, improve weak areas, and become more confident.

## ✨ Features

### 🤖 AI-Powered Interview
- Dynamically generate interview questions using Groq AI.
- Questions personalized according to job role and experience.
- Choose interview difficulty based on experience.

### 📝 Custom Interview Length
| Interview Type | Questions |
|---|---:|
| Quick | 5 |
| Standard | 10 |
| Detailed | 15 |

### 🎙️ Multiple Interview Modes
- **Text Mode:** Type your answers.
- **Voice Answer Mode:** Speak or type your answers.
- **Voice-Only Mode:** Listen to AI questions and respond through your microphone.

### 📊 AI-Based Performance Evaluation
- Overall performance score.
- Identify strengths.
- Identify weak areas.
- Personalized improvement suggestions.
- Detailed AI-generated feedback.

### 🎨 Modern User Interface
- Modern dark-themed interface.
- Responsive design.
- Interactive question navigation.
- Real-time interview progress.
- Speech recognition and text-to-speech support.
- Loading indicators and error handling.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| AI Integration | Groq API |
| HTTP Client | Axios |
| Routing | React Router DOM |
| Voice Features | Web Speech API |
| Version Control | Git & GitHub |

---

## 🏗️ Project Architecture

```text
PrepWise
│
├── frontendAi/
│   └── React Application
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── services/
│       └── utils/
│
├── backend/
│   └── Node.js + Express Server
│       ├── controllers/
│       ├── routes/
│       ├── server.js
│       └── .env
│
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

- Node.js
- npm
- Git
- Groq API Key

### 1. Clone the Repository

```bash
git clone https://github.com/rainishantt/Ai_Interviewee.git
```

```bash
cd Ai_Interviewee
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
GROQ_API_KEY=your_groq_api_key
```

Start the backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontendAi
npm install
```

Start the frontend:

```bash
npm run dev
```

Open in browser:

```text
http://localhost:5173
```

---

## 🔗 API Endpoints

**Base URL:** `http://localhost:5000/api/interview`

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/questions` | Generate AI interview questions |
| POST | `/evaluate` | Evaluate candidate answers |

### Generate Questions

**Request:**

```json
{
  "role": "Java Developer",
  "experience": "Fresher",
  "questionCount": 5
}
```

### Evaluate Answers

**Request:** Candidate information and submitted answers are sent to the evaluation endpoint.

---

## 🔄 Application Workflow

```text
       Candidate
           |
           v
    Select Job Role
           |
           v
    Select Experience
           |
           v
    Choose Interview Length
           |
           v
    Select Interview Mode
           |
           v
   AI Generates Questions
           |
           v
   Candidate Answers
           |
           v
    AI Evaluates Answers
           |
           v
   Performance Report
           |
           v
  Personalized Feedback
```

---

## 🔐 Security

- API keys are stored in environment variables.
- Actual `.env` files are excluded from Git.
- `.env.example` provides the required configuration format.
- Never commit or share your actual Groq API key.

---

## 🚀 Future Enhancements

- User authentication and profiles.
- Database integration for interview history.
- Resume-based question generation.
- Interview performance analytics.
- Downloadable PDF evaluation reports.
- More AI model integrations.

---

## 👨‍💻 Author

**Nishant Rai**

- GitHub: [@rainishantt](https://github.com/rainishantt)
- Project: [PrepWise – AI Interview Platform](https://github.com/rainishantt/Ai_Interviewee)

---

<p align="center">
  ⭐ If you like this project, consider giving it a star!
  <br/><br/>
  <b>PrepWise – Practice Smart. Speak Confidently. Succeed.</b>
</p>
