# Development Log — LEVELUP LANG

This development log documents the weekly progress, challenges, solutions, and key learning outcomes for the LEVELUP LANG capstone project.

---

## Week 1 — Planning, Proposal, and Architecture

### Progress

- Finalized the app idea: a goal-based language exam preparation web application.
- Defined the target users: self-study learners preparing for official language exams.
- Created the main feature list:
  - User authentication
  - Exam goal setup
  - Personalized study plan
  - Quizzes
  - Progress dashboard
  - Admin question management
- Designed the full-stack architecture using React, Node.js, Express, and MongoDB.
- Planned the folder structure with separate frontend and backend folders.

### Challenges

At first, the project idea was broad because language learning apps can include many different features. It was difficult to decide which features should be included in the capstone version.

### Solution

I focused the app on one strong problem: helping students prepare for a specific official exam level before a deadline. This made the app more focused and easier to build within the project timeline.

### Key Learning

A good capstone project does not need every possible feature. It needs a clear problem, a realistic solution, and a well-organized structure.

---

## Week 2 — Backend Setup and Authentication

### Progress

- Created the Express backend.
- Connected the backend to MongoDB using Mongoose.
- Created the User model.
- Built register and login routes.
- Added password hashing with bcrypt.
- Added JWT authentication.
- Created protected route middleware.

### Challenges

Authentication was one of the most important but difficult parts because the frontend and backend need to work together securely.

### Solution

I separated authentication logic into routes, controllers, middleware, and utility files. This made the code easier to debug and maintain.

### Key Learning

JWT authentication works best when the token is created on login, stored on the frontend, and sent with protected API requests.

---

## Week 3 — Study Goal and Personalized Plan Generator

### Progress

- Created the StudyGoal model.
- Built the study goal API routes.
- Created a study-plan generator utility.
- Implemented the logic to calculate weeks remaining before the exam date.
- Generated weekly targets for vocabulary, grammar, reading, listening, quizzes, and mock tests.

### Challenges

The study plan needed to feel realistic and useful, not random.

### Solution

I used exam level difficulty and available study time to calculate task intensity. Higher levels and shorter preparation periods create a heavier weekly workload.

### Key Learning

Backend utility functions are useful for separating business logic from controllers.

---

## Week 4 — Quiz System and Progress Tracking

### Progress

- Created the Question and QuizResult models.
- Added quiz question routes.
- Added quiz submission route.
- Built score calculation logic.
- Saved quiz results to MongoDB.
- Created dashboard summary API.

### Challenges

The quiz result needed to save correct answers, incorrect answers, score percentage, and weak categories.

### Solution

I created a scoreQuiz utility function and used it inside the quiz controller. This allowed the scoring logic to be tested separately.

### Key Learning

For maintainability, calculation logic should not be mixed directly into route files.

---

## Week 5 — React Frontend and User Interface

### Progress

- Created the React frontend with Vite.
- Set up React Router.
- Created reusable components:
  - Navbar
  - ProgressBar
  - StudyPlanCard
  - QuizCard
  - StatCard
- Created pages:
  - Home
  - Register
  - Login
  - Dashboard
  - Goal Setup
  - Quiz
  - Manage Questions
- Connected frontend to backend with Axios.

### Challenges

Managing login state across different pages was challenging.

### Solution

I created an AuthContext to store the current user, token, login function, register function, and logout function.

### Key Learning

Context API is useful for global state such as authentication.

---

## Week 6 — Testing, Debugging, and Deployment Preparation

### Progress

- Added backend tests using Jest and Supertest.
- Added frontend tests using Vitest and React Testing Library.
- Tested API endpoints with Postman.
- Added `.env.example` files.
- Wrote README documentation.
- Prepared deployment guide for Render and Vercel.

### Challenges

Testing protected routes required creating a test user and using a JWT token in API requests.

### Solution

I used test helper functions and mongodb-memory-server so tests could run without affecting the real database.

### Key Learning

Testing is easier when the app is modular and each feature has a clear responsibility.

---

## Final Reflection

This project helped me understand how a full-stack web application is structured from frontend to backend. I learned how to design a modular architecture, connect React to Express APIs, store data in MongoDB, implement authentication, build CRUD functionality, write tests, and prepare a project for deployment.

The biggest challenge was connecting all parts of the application together in a clean way. The most important lesson was that planning the architecture early makes development and debugging much easier.
