Project Name: LEVELUP LANG  
Project Type: Full-Stack Web Application  

##Week 1 – Project Planning and Idea Development
Progress:
During the first week, I focused on planning the concept and structure of my capstone project. I wanted to build an educational web application that solves a real learning problem. Since many language learners prepare for exams such as JLPT, I decided to create a goal-based language learning platform called “LEVELUP LANG”.

I planned the main features of the application, including:
- User registration and login
- Exam level selection
- Learning dashboard
- Vocabulary, grammar, reading, and listening materials
- Practice questions
- Mini quizzes
- Mock tests and mock exams
- Progress tracking

Challenges:
One challenge was deciding how to make the app different from a normal language learning website. I overcame this by focusing on “goal-based learning”. Instead of giving random materials, the app is designed around the user’s target exam level and study timeline.

Key Learnings:
I learned that planning the user flow before coding is very important. It helped me understand what pages, components, and backend routes I needed to create.

##Week 2 – Frontend Structure and UI Development
Progress:
In the second week, I started building the frontend using React and Vite. I created the main structure of the application and built reusable components for different pages.

Main frontend pages/components created:

- Home page
- Login page
- Register page
- Dashboard page
- Exam selection section
- Materials section
- Practice section
- Quiz section
- Mock test section

I also worked on improving the visual design of the website to make it look more modern, clean, and user-friendly.

Challenges:
At first, the design looked too plain and not professional enough. I improved it by using better spacing, clearer sections, rounded cards, gradients, and a more consistent color theme.

Key Learnings:
I learned how important UI/UX design is for a web application. Even if the functions work correctly, the app still needs to look clean and easy to use so users can enjoy using it.

Code Snippet:
Example of a React component structure:

```jsx
function Dashboard() {
  return (
    <main className="dashboard">
      <section className="welcome-card">
        <h1>Welcome to LEVELUP LANG</h1>
        <p>Choose your target exam and start your learning journey.</p>
      </section>

      <section className="learning-grid">
        <div className="learning-card">Vocabulary</div>
        <div className="learning-card">Grammar</div>
        <div className="learning-card">Reading</div>
        <div className="learning-card">Listening</div>
      </section>
    </main>
  );
}

export default Dashboard;

##Week 3 – Backend API Development
Progress:
In the third week, I started developing the backend using Node.js and Express.js. I created the server structure and connected the backend to MongoDB Atlas.
Backend features created:
•	Express server setup 
•	MongoDB connection 
•	API route testing 
•	User model 
•	Authentication routes 
•	Register API 
•	Login API 
•	Protected routes using JWT 

I also tested the backend route:
http://localhost:5000/api
The API successfully returned:
{
  "message": "LEVELUP LANG API is running successfully!"
}

Challenges:
I had several backend issues during development, such as:
•	MongoDB connection errors 
•	Authentication errors 
•	Server port already in use 
•	API route not found errors 
One example was the EADDRINUSE error, which happened because port 5000 was already being used. I solved this by stopping the existing server process or using a different port.

Key Learnings:
I learned how the frontend and backend communicate through API requests. I also learned how important environment variables are for protecting sensitive information such as MongoDB connection strings and JWT secrets.

Code Snippet:
Example Express API route:
app.get("/api", (req, res) => {
  res.json({
    message: "LEVELUP LANG API is running successfully!"
  });
});
Example MongoDB connection:
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((error) => console.error("MongoDB connection error:", error));

##Week 4 – User Authentication System
Progress:
In the fourth week, I focused on building the user authentication system. I added register and login functionality, so users can create an account and access their dashboard.
Authentication features included:
•	User registration 
•	Password hashing with bcrypt 
•	User login 
•	JWT token generation 
•	Error handling for incorrect email or password 
•	Saving user authentication state on the frontend 

Challenges:
One of the biggest challenges was that login did not work successfully at first. I had to check the frontend request, backend route, database user data, and environment variables.
I solved the issue by carefully checking:
•	The API URL used in the frontend 
•	The backend login route 
•	The password comparison logic 
•	The MongoDB user collection 
•	The JWT secret key 

Key Learnings:
I learned that authentication requires both frontend and backend to work correctly together. A small mistake in the API URL, request body, or backend route can stop the login system from working.

Code Snippet:
Example login request:
const handleLogin = async (email, password) => {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }

    localStorage.setItem("token", data.token);
  } catch (error) {
    console.error("Login error:", error.message);
  }
};

##Week 5 – Learning Materials, Practice, and Quiz Features
Progress:
In the fifth week, I worked on the core learning content of the application. I added structured learning materials for different JLPT levels. Each level includes vocabulary, grammar, reading, listening, practice questions, mini quizzes, mock tests, and mock exams.
Main content features:
•	JLPT level data 
•	Vocabulary examples 
•	Grammar examples 
•	Reading practice topics 
•	Listening practice topics 
•	Practice questions 
•	Mini quiz structure 
•	Mock test and mock exam sections 

Challenges:
A challenge was organizing the learning content clearly. At first, the materials section did not have enough practice activities for vocabulary, grammar, reading, and listening. I improved this by adding more structured practice sections so the app felt more complete and useful.

Key Learnings:
I learned how to structure data in a way that can be reused by different components. Instead of hard-coding everything separately, I created exam data objects that can be displayed dynamically.

Code Snippet:
Example exam data structure:
const examData = {
  "JLPT N5": {
    level: "N5",
    vocabulary: 800,
    grammar: 80,
    reading: 20,
    listening: 20,
    practiceQuestions: 300,
    miniQuizzes: 20,
    mockTests: 4,
    mockExams: 2,
    sampleVocabulary: ["食べる", "行く", "見る", "学校"],
    sampleGrammar: ["〜です", "〜ます", "〜ません", "〜は〜です"]
  }
};

##Week 6 – Deployment and Final Testing
Progress:
In the sixth week, I worked on deploying the project using Render. I connected my GitHub repository to Render and deployed the backend server.
The backend build was successful, and the server started running on Render.
I also tested the deployed API and checked whether the frontend could communicate with the backend correctly.

Challenges:
After deployment, I saw this message:
Cannot GET /
This happened because the backend server did not have a route for /. The API route was working, but the root route was missing. I solved this by adding a simple root route to the backend.

Code Snippet:
Root route added to solve Cannot GET /:
app.get("/", (req, res) => {
  res.send("LEVELUP LANG server is running.");
});
API route:
app.get("/api", (req, res) => {
  res.json({
    message: "LEVELUP LANG API is running successfully!"
  });
});

Key Learnings:
I learned that deployment is different from local development. Even if the app works locally, deployment can have new issues related to environment variables, build commands, start commands, and API URLs.
I also learned how important it is to test both:
•	Local development version 
•	Deployed production version 

Final Reflection
Developing LEVELUP LANG helped me understand the full process of building a full-stack web application. I learned how to plan an application, build a frontend with React, create a backend with Express, connect to MongoDB, implement authentication, and deploy the project online.
The most challenging parts were authentication, API connection, MongoDB setup, and deployment. However, by debugging step by step, reading error messages carefully, and testing each part separately, I was able to solve the problems.
This project improved my skills in:
•	React component development 
•	Frontend UI design 
•	RESTful API development 
•	Node.js and Express.js 
•	MongoDB database connection 
•	User authentication 
•	Debugging 
•	GitHub version control 
•	Render deployment 

Overall, LEVELUP LANG is a meaningful project because it combines my interest in technology and language learning. It also demonstrates my ability to build a complete full-stack web application from planning to deployment.
