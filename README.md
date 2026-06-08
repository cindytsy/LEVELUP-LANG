# LEVELUP LANG

## Project Overview

LEVELUP LANG is a full-stack language learning web application designed to help users prepare for official language exams, such as the Japanese Language Proficiency Test (JLPT). The application provides structured study materials, practice exercises, quizzes, mock tests, mock exams, and progress tracking based on the user’s selected target exam level.

The main goal of LEVELUP LANG is to help learners study with a clear purpose instead of learning randomly. Users can choose their target exam level, such as JLPT N5, N4, N3, N2, or N1, and follow a guided learning path that focuses on vocabulary, grammar, reading, listening, and exam practice.

This project was created as a full-stack capstone project to demonstrate front-end development, back-end development, database integration, user authentication, API handling, responsive design, routing, and deployment skills.

---

## Features

- User registration and login system
- Secure user authentication
- Protected routes for logged-in users
- Target exam level selection
- JLPT levels including N5, N4, N3, N2, and N1
- Vocabulary learning materials
- Grammar learning materials
- Reading practice
- Listening practice
- Practice questions for each exam level
- Mini quizzes
- Mock tests
- Mock exams
- Dashboard for users to view their learning progress
- Study guidance based on selected target level
- Responsive design for desktop, tablet, and mobile screens
- Modern and user-friendly interface
- RESTful API connection between front end and back end
- MongoDB database integration

---

## Installation Instructions

Follow the steps below to set up the project locally.

### 1. Clone the Repository

```bash
git clone < https://github.com/cindytsy/LEVELUP-LANG.git >
```

Go into the project folder:

```bash
cd levelup-lang
```

### 2. Install Front-End Dependencies

Go to the client folder:

```bash
cd client
```

Install the required packages:

```bash
npm install
```

### 3. Install Back-End Dependencies

Go to the server folder:

```bash
cd ../server
```

Install the required packages:

```bash
npm install
```

### 4. Set Up Environment Variables

Inside the `server` folder, create a `.env` file and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

Inside the `client` folder, create a `.env` file and add:

```env
VITE_API_URL=https://levelup-lang-api.onrender.com/api
```

Important: Do not upload your real `.env` file to GitHub because it may contain private information such as your MongoDB connection string and JWT secret.

### 5. Start the Back-End Server

Inside the `server` folder, run:

```bash
npm run dev
```

The back-end server should run on:

```text
https://levelup-lang-api.onrender.com
```

You can test the API by opening:

```text
https://levelup-lang-api.onrender.com/api
```

Expected response:

```json
{
  "message": "LEVELUP LANG API is running successfully!"
}
```

### 6. Start the Front-End Application

Open another terminal.

Go to the client folder:

```bash
cd client
```

Run:

```bash
npm run dev
```

The front-end application should run on:

```text
https://levelup-lang.onrender.com
```

---

## Usage

1. Open the application in your browser.
2. Register a new account.
3. Log in with your account.
4. Choose your target language exam level.
5. View the recommended study materials for your selected level.
6. Study vocabulary, grammar, reading, and listening materials.
7. Complete practice questions and mini quizzes.
8. Take mock tests and mock exams to check your progress.
9. Track your learning progress through the dashboard.
10. Continue studying based on your target level and learning needs.

---

## Technologies Used

### Front End

- React
- Vite
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Axios

### Back End

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token
- bcrypt.js
- dotenv
- CORS

### Development Tools

- Visual Studio Code
- Git
- GitHub
- MongoDB Atlas
- Render

---

## Project Structure

```text
levelup-lang/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── setupTests.js
│   │   └── styles.css
│   │
│   ├── node_modules/
│   ├── .env
│   ├── index.html
│   ├── package-lock.json
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── node_modules/
│   ├── routes/
│   ├── scripts/
│   ├── tests/
│   ├── utils/
│   ├── .env
│   ├── app.js
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
│
├── README.md
└── .gitignore
```

---

## API Overview

The back-end server provides API routes for handling user accounts, authentication, and learning-related data.

Example API base URL:

```text
https://levelup-lang-api.onrender.com/api
```

Example API response:

```json
{
  "message": "LEVELUP LANG API is running successfully!"
}
```

---

## Future Improvements

In the future, LEVELUP LANG could be improved with the following features:

- AI-powered personalized study recommendations
- AI speaking practice
- AI writing correction
- More language exams, such as TOPIK, TOEIC, IELTS, HSK, and DELF
- Flashcard review system
- Spaced repetition learning system
- Calendar-based study planner
- More detailed progress analytics
- Audio-based listening exercises
- Speaking pronunciation feedback
- Admin dashboard for managing learning materials
- Gamification features such as badges, streaks, levels, and points
- Dark mode
- Mobile app version
- Email reminder system
- Premium course system
- More advanced mock exam scoring and feedback

---

## Author

Created by Sin Yi Tsang.

---

## Project Status

This project is currently under development as a full-stack capstone project. More features and improvements will be added in the future.