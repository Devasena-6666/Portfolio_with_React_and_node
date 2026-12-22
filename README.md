# Devasena G | Full-Stack Developer Portfolio

<p align="center">
<img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
<img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
<img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
<img src="https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white" />
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
</p>

<p align="center">
A modern, responsive full-stack personal portfolio built using React, Vite, Node.js, Express.js and SQLite.
</p>

---

## About Me

Hi! I'm **Devasena G**, a third-year B.Tech Information Technology student passionate about Artificial Intelligence, Machine Learning, Deep Learning and Full-Stack Development.

I enjoy building intelligent applications, exploring emerging technologies and developing real-world solutions using AI and modern web technologies.

This portfolio showcases my technical skills, projects, education, experience and achievements.

## About the Project

This is my personal portfolio website developed using React and Vite, integrated with a Node.js and Express.js backend and an SQLite database.

The application follows a full-stack architecture where the frontend communicates with the backend through REST APIs to dynamically retrieve and display project information stored in SQLite.

## Features

- Modern and responsive portfolio design.
- Personal introduction and profile.
- Education and academic details.
- Technical skills showcase.
- Projects displayed dynamically from SQLite.
- REST API integration using Express.js.
- Node.js backend architecture.
- SQLite database integration.
- Loading and error handling.
- GitHub repository links.
- Separate frontend and backend setup.

## Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Hooks
- Fetch API

**Backend**
- Node.js
- Express.js
- REST API
- CORS
- dotenv

**Database**
- SQLite
- better-sqlite3

**Tools**
- Git
- GitHub
- VS Code

## Application Architecture

```text
React + Vite
|
|
Fetch API
|
v
Express.js
|
|
Node.js
|
v
SQLite Database
|
|
Project Records
|
v
JSON Response
|
v
Dynamic Project Cards
```

## Project Structure

```text
MY-PORTFOLIO-REACT/
│
├── backend/
│ ├── config/
│ │ └── database.js
│ ├── routes/
│ │ └── projectRoutes.js
│ ├── database/
│ │ └── projects.db
│ ├── server.js
│ ├── package.json
│ └── .env.example
│
├── public/
│
├── src/
│ ├── components/
│ ├── pages/
│ ├── App.jsx
│ ├── App.css
│ └── main.jsx
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Featured Projects

### 1. AI-Powered Public Transport Crowd Prediction System

An intelligent public transportation platform that uses computer vision and machine learning to estimate passenger density, monitor bus crowd levels and support better public transport management.

**Technologies:** Python, Flask, YOLO, OpenCV, Machine Learning, JavaScript, SQLite.

[View Project on GitHub](https://github.com/Devasena-6666/Bus_Crowd_prediction)

### 2. Intelligent Vehicle Damage Detection and Recommendation System

An AI-powered application that uses YOLO-based computer vision to detect vehicle damage, identify damage categories and generate vehicle damage assessment information.

**Technologies:** Python, Flask, YOLO, OpenCV, Deep Learning, SQLite.

[View Project on GitHub](https://github.com/Devasena-6666/Intelligent-recommendation-system)

## Backend API Documentation

The backend provides REST API endpoints to retrieve project information from the SQLite database.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/projects` | Retrieve all projects |
| GET | `/api/projects/:id` | Retrieve a project by ID |

### Example API Response

```json
{
"success": true,
"count": 2,
"projects": [
{
"id": 1,
"title": "AI-Powered Public Transport Crowd Prediction System",
"category": "AI / Machine Learning",
"technologies": [
"Python",
"Flask",
"YOLO",
"OpenCV"
]
}
]
}
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Devasena-6666/MY-PORTFOLIO-REACT.git
```

### 2. Navigate to the Project

```bash
cd MY-PORTFOLIO-REACT
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd backend
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the backend folder:

```env
PORT=5000
```

Create a `.env` file in the frontend root folder:

```env
VITE_API_URL=http://localhost:5000
```

### 6. Start the Backend Server

Open a terminal:

```bash
cd backend
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 7. Start the Frontend Server

Open another terminal in the project root:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

Open the frontend URL in your browser to explore the portfolio.

## Database Workflow

1. The backend initializes the SQLite database.
2. The projects table is created if it does not exist.
3. Initial project records are inserted when the database is empty.
4. Express handles incoming API requests.
5. Node.js retrieves project information from SQLite.
6. The backend returns project data in JSON format.
7. React fetches the data and displays the project cards dynamically.

## How It Works

- React manages the portfolio user interface.
- The Projects component sends an HTTP GET request.
- Express receives the request through the REST API.
- The backend queries the SQLite database.
- Project information is returned as JSON.
- React updates its state and renders the project cards.

## Learning Outcomes

Through this project, I gained practical experience in:

- React component-based development.
- Frontend and backend integration.
- Node.js server-side development.
- Building REST APIs using Express.js.
- SQLite database management.
- Fetching and displaying dynamic data.
- Handling asynchronous operations.
- Understanding full-stack application architecture.

## Future Enhancements

- Admin dashboard for project management.
- Add, update and delete project APIs.
- Contact form with backend integration.
- User authentication.
- Portfolio analytics dashboard.

## Connect With Me

**Devasena G**

B.Tech Information Technology | Aspiring AI/ML Engineer | Full-Stack Developer

- GitHub: [@Devasena-6666](https://github.com/Devasena-6666)
- Portfolio Repository: [MY-PORTFOLIO-REACT](https://github.com/Devasena-6666/MY-PORTFOLIO-REACT)

---

<p align="center">
<b>Designed and Developed by Devasena G</b>
</p>

<p align="center">
Building • Learning • Innovating
</p>
:::
