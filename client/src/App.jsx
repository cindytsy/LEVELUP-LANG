import React, { useEffect, useMemo, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import VocabularyPractice from "./components/VocabularyPractice";
import GrammarPractice from "./components/GrammarPractice";
import ReadingPractice from "./components/ReadingPractice";
import ListeningPractice from "./components/ListeningPractice";

import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";

import "./styles.css";

const todayString = () => new Date().toISOString().slice(0, 10);

const categoryList = [
  { key: "vocabulary", label: "Vocabulary", unit: "words" },
  { key: "grammar", label: "Grammar", unit: "lessons" },
  { key: "reading", label: "Reading", unit: "passages" },
  { key: "listening", label: "Listening", unit: "practices" },
  { key: "practiceQuestions", label: "Practice Questions", unit: "questions" },
  { key: "miniQuizzes", label: "Mini Quizzes", unit: "quizzes" },
  { key: "mockTests", label: "Mock Tests", unit: "tests" },
  { key: "mockExams", label: "Mock Exams", unit: "exams" },
];

function createJLPTLevel(level, total, materials) {
  return {
    title: `JLPT ${level}`,
    description: `Focused study materials for Japanese ${level} exam preparation.`,
    total,
    materials,

    vocabularyPractice: [
      {
        question: `What does ${materials.vocabulary[0]} mean?`,
        options: [
          "Correct meaning",
          "Wrong meaning A",
          "Wrong meaning B",
          "Wrong meaning C",
        ],
        answer: "Correct meaning",
      },
      {
        question: `Which word is included in ${level} vocabulary?`,
        options: [
          materials.vocabulary[1],
          "Not related",
          "Random word",
          "Wrong answer",
        ],
        answer: materials.vocabulary[1],
      },
    ],

    grammarPractice: [
      {
        question: `Choose the correct grammar pattern for ${level}:`,
        options: [
          materials.grammar[0],
          "wrong grammar A",
          "wrong grammar B",
          "wrong grammar C",
        ],
        answer: materials.grammar[0],
      },
      {
        question: `Which grammar is useful for ${level} exam preparation?`,
        options: [
          materials.grammar[1],
          "incorrect option",
          "not grammar",
          "random answer",
        ],
        answer: materials.grammar[1],
      },
    ],

    readingPractice: [
      {
        passage: `This is a ${level} reading practice about: ${materials.reading[0]}. Read the topic carefully and choose the main idea.`,
        question: "What should you identify first in a reading passage?",
        options: ["Main idea", "Font size", "Page number", "Writer's birthday"],
        answer: "Main idea",
      },
      {
        passage: `Topic: ${materials.reading[1]}. The learner should understand key details and purpose.`,
        question: "What is reading practice mainly testing?",
        options: ["Text understanding", "Speaking speed", "Drawing skill", "Typing speed"],
        answer: "Text understanding",
      },
    ],

    listeningPractice: [
      {
        transcript: `Listening topic: ${materials.listening[0]}. Please imagine you are listening to a short conversation.`,
        question: "What should you focus on during listening practice?",
        options: ["Key information", "Font size", "Handwriting", "Page number"],
        answer: "Key information",
      },
      {
        transcript: `Listening topic: ${materials.listening[1]}. Listen for time, place, speaker intention, and details.`,
        question: "After listening, what should you do?",
        options: [
          "Check mistakes and review",
          "Ignore mistakes",
          "Stop studying",
          "Only memorize kanji",
        ],
        answer: "Check mistakes and review",
      },
    ],

    quizBank: [
      {
        question: `Which vocabulary is suitable for ${level} study?`,
        options: materials.vocabulary,
        answer: materials.vocabulary[0],
      },
      {
        question: `Which grammar pattern belongs to ${level} practice?`,
        options: materials.grammar,
        answer: materials.grammar[0],
      },
      {
        question: "What skill does reading practice mainly train?",
        options: ["Speaking speed", "Text understanding", "Handwriting", "Typing"],
        answer: "Text understanding",
      },
      {
        question: "What should you do after a listening practice?",
        options: [
          "Ignore mistakes",
          "Check transcript and repeat weak parts",
          "Only memorize kanji",
          "Stop studying",
        ],
        answer: "Check transcript and repeat weak parts",
      },
    ],

    mockQuestions: [
      {
        section: "Vocabulary",
        question: `Choose the best meaning of: ${materials.vocabulary[0]}`,
        options: [
          "Correct meaning",
          "Wrong meaning A",
          "Wrong meaning B",
          "Wrong meaning C",
        ],
        answer: "Correct meaning",
      },
      {
        section: "Grammar",
        question: `Choose the correct usage of: ${materials.grammar[0]}`,
        options: [
          "Correct grammar usage",
          "Wrong usage A",
          "Wrong usage B",
          "Wrong usage C",
        ],
        answer: "Correct grammar usage",
      },
      {
        section: "Reading",
        question: `In a ${level} reading passage, what is important?`,
        options: ["Main idea", "Font size", "Page number", "Writer age"],
        answer: "Main idea",
      },
      {
        section: "Listening",
        question: `In ${level} listening practice, what is most important?`,
        options: ["Key information", "Writing speed", "Drawing skill", "Handwriting"],
        answer: "Key information",
      },
    ],
  };
}

const examData = {
  "JLPT N5": createJLPTLevel(
    "N5",
    {
      vocabulary: 800,
      grammar: 80,
      reading: 20,
      listening: 20,
      practiceQuestions: 300,
      miniQuizzes: 20,
      mockTests: 4,
      mockExams: 2,
    },
    {
      vocabulary: ["食べる", "行く", "見る", "学校"],
      grammar: ["〜です", "〜ます", "〜ません", "〜は〜です"],
      reading: ["Simple self-introduction", "Daily schedule", "Shopping note", "School life"],
      listening: ["Basic greetings", "Time and date", "Simple directions", "Daily conversation"],
    }
  ),

  "JLPT N4": createJLPTLevel(
    "N4",
    {
      vocabulary: 1500,
      grammar: 120,
      reading: 35,
      listening: 35,
      practiceQuestions: 500,
      miniQuizzes: 30,
      mockTests: 5,
      mockExams: 3,
    },
    {
      vocabulary: ["予約", "説明", "便利", "必要"],
      grammar: ["〜たことがある", "〜ながら", "〜と思います", "〜てしまう"],
      reading: ["Travel notice", "Workplace message", "Short email", "Daily opinion text"],
      listening: ["Restaurant conversation", "Station announcement", "Phone message", "Simple interview"],
    }
  ),

  "JLPT N3": createJLPTLevel(
    "N3",
    {
      vocabulary: 3700,
      grammar: 200,
      reading: 60,
      listening: 60,
      practiceQuestions: 800,
      miniQuizzes: 40,
      mockTests: 6,
      mockExams: 4,
    },
    {
      vocabulary: ["影響", "経験", "努力", "状況"],
      grammar: ["〜わけではない", "〜によって", "〜ために", "〜ばかり"],
      reading: ["Opinion article", "Work email", "Short essay", "Public announcement"],
      listening: ["Workplace discussion", "Daily problem solving", "News summary", "Advice conversation"],
    }
  ),

  "JLPT N2": createJLPTLevel(
    "N2",
    {
      vocabulary: 6000,
      grammar: 280,
      reading: 80,
      listening: 80,
      practiceQuestions: 1000,
      miniQuizzes: 50,
      mockTests: 8,
      mockExams: 5,
    },
    {
      vocabulary: ["改善", "価値観", "主張", "傾向"],
      grammar: ["〜に限らず", "〜に伴って", "〜ものの", "〜かねない"],
      reading: ["Business article", "Social issue essay", "Long email", "Editorial passage"],
      listening: ["Business meeting", "News commentary", "Problem discussion", "Formal announcement"],
    }
  ),

  "JLPT N1": createJLPTLevel(
    "N1",
    {
      vocabulary: 10000,
      grammar: 350,
      reading: 100,
      listening: 100,
      practiceQuestions: 1200,
      miniQuizzes: 60,
      mockTests: 10,
      mockExams: 6,
    },
    {
      vocabulary: ["抽象的", "概念", "矛盾", "円滑"],
      grammar: ["〜に至るまで", "〜を余儀なくされる", "〜にたえない", "〜までもない"],
      reading: ["Academic essay", "Complex opinion article", "Newspaper editorial", "Critical review"],
      listening: ["Fast formal conversation", "Lecture summary", "Business negotiation", "Abstract discussion"],
    }
  ),
};

const defaultGoal = {
  name: "",
  language: "Japanese",
  target: "JLPT N1",
  targetDate: "2026-12-06",
  studyDays: "5",
  reason: "I want to pass my target language exam and improve my future opportunities.",
  startDate: todayString(),
};

const defaultProgress = {
  vocabulary: 0,
  grammar: 0,
  reading: 0,
  listening: 0,
  practiceQuestions: 0,
  miniQuizzes: 0,
  mockTests: 0,
  mockExams: 0,
  quizScores: [],
  mockScores: [],
};

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function getDaysBetween(start, end) {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const difference = endDate - startDate;
  return Math.ceil(difference / (1000 * 60 * 60 * 24));
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/*
  This is your original app.
  I only changed the function name from App to LevelUpLangApp
  because App is now used for BrowserRouter + login/register routes.
*/
function LevelUpLangApp() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [page, setPage] = useState("home");

  const [goal, setGoal] = useState(() => ({
    ...defaultGoal,
    ...loadFromStorage("levelupGoal", defaultGoal),
  }));

  const [progress, setProgress] = useState(() => ({
    ...defaultProgress,
    ...loadFromStorage("levelupProgress", defaultProgress),
  }));

  const [miniQuizAnswers, setMiniQuizAnswers] = useState({});
  const [mockAnswers, setMockAnswers] = useState({});
  const [activeMock, setActiveMock] = useState(false);
  const [mockType, setMockType] = useState("test");
  const [timer, setTimer] = useState(0);

  const currentExam = examData[goal.target] || examData["JLPT N1"];

  useEffect(() => {
    localStorage.setItem("levelupGoal", JSON.stringify(goal));
    localStorage.setItem("levelupProgress", JSON.stringify(progress));
  }, [goal, progress]);

  useEffect(() => {
    if (!activeMock || timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((time) => time - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [activeMock, timer]);

  const studyPlan = useMemo(() => {
    const totalDays = Math.max(1, getDaysBetween(goal.startDate, goal.targetDate));
    const daysPassed = Math.max(0, getDaysBetween(goal.startDate, todayString()));
    const daysRemaining = Math.max(1, getDaysBetween(todayString(), goal.targetDate));
    const weeksRemaining = Math.max(1, Math.ceil(daysRemaining / 7));

    const weeklyPlan = {};

    categoryList.forEach((category) => {
      const totalRequired = currentExam.total[category.key];
      const completed = progress[category.key] || 0;
      const remaining = Math.max(0, totalRequired - completed);
      weeklyPlan[category.key] = Math.ceil(remaining / weeksRemaining);
    });

    const categoryPercents = categoryList.map((category) => {
      const totalRequired = currentExam.total[category.key];
      const completed = progress[category.key] || 0;
      return Math.min(100, Math.round((completed / totalRequired) * 100));
    });

    const overallPercent = Math.round(
      categoryPercents.reduce((sum, value) => sum + value, 0) / categoryPercents.length
    );

    const expectedPercent = Math.min(100, Math.round((daysPassed / totalDays) * 100));
    const onTrack = overallPercent + 5 >= expectedPercent;

    return {
      daysRemaining,
      weeksRemaining,
      weeklyPlan,
      overallPercent,
      expectedPercent,
      onTrack,
    };
  }, [goal, progress, currentExam]);

  const smartGuidance = `To stay on track this week, complete ${studyPlan.weeklyPlan.grammar} grammar lesson(s), ${studyPlan.weeklyPlan.listening} listening practice(s), ${studyPlan.weeklyPlan.reading} reading passage(s), ${studyPlan.weeklyPlan.practiceQuestions} practice question(s), ${studyPlan.weeklyPlan.miniQuizzes} mini quiz(zes), and ${studyPlan.weeklyPlan.mockTests} mock test(s).`;

  function handleLogout() {
    logout();
    navigate("/login");
  }

  function updateGoal(event) {
    const { name, value } = event.target;
    setGoal((previousGoal) => ({
      ...previousGoal,
      [name]: value,
    }));
  }

  function saveGoal(event) {
    event.preventDefault();
    setPage("dashboard");
  }

  function addProgress(key, amount) {
    setProgress((previousProgress) => {
      const totalAllowed = currentExam.total[key];

      return {
        ...previousProgress,
        [key]: Math.min(totalAllowed, (previousProgress[key] || 0) + amount),
      };
    });
  }

  function completeDailyPractice() {
    addProgress("practiceQuestions", 10);
    alert("Nice work! You completed 10 daily practice questions.");
  }

  function chooseMiniQuizAnswer(index, answer) {
    setMiniQuizAnswers((previousAnswers) => ({
      ...previousAnswers,
      [index]: answer,
    }));
  }

  function submitMiniQuiz() {
    let correct = 0;

    currentExam.quizBank.forEach((question, index) => {
      if (miniQuizAnswers[index] === question.answer) {
        correct += 1;
      }
    });

    const score = Math.round((correct / currentExam.quizBank.length) * 100);

    setProgress((previousProgress) => ({
      ...previousProgress,
      miniQuizzes: Math.min(currentExam.total.miniQuizzes, previousProgress.miniQuizzes + 1),
      practiceQuestions: Math.min(
        currentExam.total.practiceQuestions,
        previousProgress.practiceQuestions + currentExam.quizBank.length
      ),
      quizScores: [
        ...previousProgress.quizScores,
        {
          date: new Date().toLocaleDateString(),
          target: goal.target,
          score,
        },
      ],
    }));

    setMiniQuizAnswers({});
    alert(`Your mini quiz score is ${score}%. Keep going!`);
    setPage("progress");
  }

  function startMock(type) {
    setMockType(type);
    setActiveMock(true);
    setMockAnswers({});
    setTimer(type === "exam" ? 30 * 60 : 10 * 60);
  }

  function chooseMockAnswer(index, answer) {
    setMockAnswers((previousAnswers) => ({
      ...previousAnswers,
      [index]: answer,
    }));
  }

  function submitMock() {
    let correct = 0;

    currentExam.mockQuestions.forEach((question, index) => {
      if (mockAnswers[index] === question.answer) {
        correct += 1;
      }
    });

    const score = Math.round((correct / currentExam.mockQuestions.length) * 100);
    const progressKey = mockType === "exam" ? "mockExams" : "mockTests";
    const label = mockType === "exam" ? "Mock Exam" : "Mock Test";

    setProgress((previousProgress) => ({
      ...previousProgress,
      [progressKey]: Math.min(currentExam.total[progressKey], previousProgress[progressKey] + 1),
      practiceQuestions: Math.min(
        currentExam.total.practiceQuestions,
        previousProgress.practiceQuestions + currentExam.mockQuestions.length
      ),
      mockScores: [
        ...previousProgress.mockScores,
        {
          date: new Date().toLocaleDateString(),
          target: goal.target,
          type: label,
          score,
        },
      ],
    }));

    setActiveMock(false);
    setMockAnswers({});
    alert(`${label} submitted. Your score is ${score}%.`);
    setPage("progress");
  }

  function resetProgress() {
    const confirmReset = window.confirm("Are you sure you want to reset all progress?");
    if (confirmReset) {
      setProgress(defaultProgress);
    }
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo" onClick={() => setPage("home")}>
          LEVELUP LANG
        </div>

        <div className="nav-links">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("dashboard")}>Dashboard</button>
          <button onClick={() => setPage("goal")}>Goal</button>
          <button onClick={() => setPage("materials")}>Materials</button>
          <button onClick={() => setPage("practice")}>Practice</button>
          <button onClick={() => setPage("mock")}>Mock Tests</button>
          <button onClick={() => setPage("progress")}>Progress</button>

          <span className="user-pill">
            Hi, {user?.name || "Learner"}
          </span>

          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      {page === "home" && (
        <section className="hero">
          <div className="hero-text">
            <p className="tagline">Target-based language exam preparation</p>
            <h1>Build a clear path from today to your exam goal.</h1>
            <p>
              LevelUp Lang creates a personalized study plan, gives target-based learning
              materials, tracks your progress, and tells you what to complete each week.
            </p>

            <div className="hero-buttons">
              <button className="primary" onClick={() => setPage("goal")}>
                Create Study Goal
              </button>
              <button className="secondary" onClick={() => setPage("dashboard")}>
                View My Plan
              </button>
            </div>
          </div>

          <div className="hero-card">
            <h3>Your Current Goal</h3>
            <p>
              <strong>Target:</strong> {goal.target}
            </p>
            <p>
              <strong>Exam Date:</strong> {goal.targetDate}
            </p>
            <p>
              <strong>Days Remaining:</strong> {studyPlan.daysRemaining}
            </p>
            <p>
              <strong>Overall Progress:</strong> {studyPlan.overallPercent}%
            </p>
          </div>
        </section>
      )}

      {page === "goal" && (
        <section className="page">
          <h1>Create Your Target Goal</h1>
          <p className="subtitle">
            Choose your exam target and exam date. The app will calculate your weekly study plan.
          </p>

          <form className="goal-form" onSubmit={saveGoal}>
            <label>
              Your Name
              <input name="name" value={goal.name} onChange={updateGoal} />
            </label>

            <label>
              Language
              <select name="language" value={goal.language} onChange={updateGoal}>
                <option>Japanese</option>
              </select>
            </label>

            <label>
              Target Exam Level
              <select name="target" value={goal.target} onChange={updateGoal}>
                {Object.keys(examData).map((target) => (
                  <option key={target}>{target}</option>
                ))}
              </select>
            </label>

            <label>
              Exam Date
              <input
                type="date"
                name="targetDate"
                value={goal.targetDate}
                onChange={updateGoal}
              />
            </label>

            <label>
              Study Days Per Week
              <input
                type="number"
                min="1"
                max="7"
                name="studyDays"
                value={goal.studyDays}
                onChange={updateGoal}
              />
            </label>

            <label>
              Motivation
              <textarea name="reason" value={goal.reason} onChange={updateGoal} />
            </label>

            <button className="primary" type="submit">
              Save Goal & Generate Plan
            </button>
          </form>
        </section>
      )}

      {page === "dashboard" && (
        <section className="page">
          <h1>Personalized Study Plan</h1>
          <p className="subtitle">
            Welcome {goal.name || user?.name || "learner"}! This is your weekly plan for {goal.target}.
          </p>

          <div className={studyPlan.onTrack ? "status-card on-track" : "status-card behind"}>
            <h2>{studyPlan.onTrack ? "You are on track 🌱" : "You need to catch up 💪"}</h2>
            <p>
              Your current progress is {studyPlan.overallPercent}%. Expected progress by now is{" "}
              {studyPlan.expectedPercent}%.
            </p>
          </div>

          <div className="guidance-box">
            <h2>Smart Guidance for This Week</h2>
            <p>{smartGuidance}</p>
          </div>

          <div className="plan-grid">
            {categoryList.map((category) => (
              <div className="plan-card" key={category.key}>
                <h3>{category.label}</h3>
                <p className="big-number">{studyPlan.weeklyPlan[category.key]}</p>
                <p>{category.unit} this week</p>
                <small>
                  {progress[category.key]} / {currentExam.total[category.key]} completed
                </small>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === "materials" && (
        <section className="page">
          <h1>Target-Based Learning Materials</h1>
          <p className="subtitle">
            These materials and practices are only for your selected target:{" "}
            <strong>{goal.target}</strong>.
          </p>

          <div className="material-grid">
            <VocabularyPractice
              questions={currentExam.vocabularyPractice || []}
              onComplete={(score) => addProgress("vocabulary", score)}
            />

            <GrammarPractice
              questions={currentExam.grammarPractice || []}
              onComplete={(score) => addProgress("grammar", score)}
            />

            <ReadingPractice
              questions={currentExam.readingPractice || []}
              onComplete={(score) => addProgress("reading", score)}
            />

            <ListeningPractice
              questions={currentExam.listeningPractice || []}
              onComplete={(score) => addProgress("listening", score)}
            />
          </div>
        </section>
      )}

      {page === "practice" && (
        <section className="page">
          <h1>Practice & Mini Quizzes</h1>
          <p className="subtitle">
            Complete daily exercises, mini quizzes, and topic-based practice for {goal.target}.
          </p>

          <div className="guidance-box">
            <h2>Daily Practice</h2>
            <p>Complete 10 mixed practice questions today.</p>
            <button className="primary" onClick={completeDailyPractice}>
              Complete Daily Practice
            </button>
          </div>

          <div className="quiz-box">
            <h2>Mini Quiz</h2>

            {currentExam.quizBank.map((question, index) => (
              <div className="question-card" key={index}>
                <h3>
                  {index + 1}. {question.question}
                </h3>

                <div className="options">
                  {question.options.map((option) => (
                    <button
                      key={option}
                      className={miniQuizAnswers[index] === option ? "selected" : ""}
                      onClick={() => chooseMiniQuizAnswer(index, option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <button className="primary" onClick={submitMiniQuiz}>
              Submit Mini Quiz
            </button>
          </div>
        </section>
      )}

      {page === "mock" && (
        <section className="page">
          <h1>Mock Tests & Mock Exams</h1>
          <p className="subtitle">Timed practice that simulates the real exam structure.</p>

          {!activeMock && (
            <div className="mock-start">
              <div className="mock-card">
                <h2>Mock Test</h2>
                <p>Short timed practice for one study session.</p>
                <p>
                  <strong>Time:</strong> 10 minutes
                </p>
                <button className="primary" onClick={() => startMock("test")}>
                  Start Mock Test
                </button>
              </div>

              <div className="mock-card">
                <h2>Mock Exam</h2>
                <p>Longer timed practice to simulate exam pressure.</p>
                <p>
                  <strong>Time:</strong> 30 minutes
                </p>
                <button className="primary" onClick={() => startMock("exam")}>
                  Start Mock Exam
                </button>
              </div>
            </div>
          )}

          {activeMock && (
            <div className="mock-area">
              <div className={timer === 0 ? "timer warning" : "timer"}>
                {timer === 0
                  ? "Time is up! Submit your answers."
                  : `Time Remaining: ${formatTime(timer)}`}
              </div>

              {currentExam.mockQuestions.map((question, index) => (
                <div className="question-card" key={index}>
                  <p className="section-label">{question.section}</p>
                  <h3>
                    {index + 1}. {question.question}
                  </h3>

                  <div className="options">
                    {question.options.map((option) => (
                      <button
                        key={option}
                        className={mockAnswers[index] === option ? "selected" : ""}
                        onClick={() => chooseMockAnswer(index, option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <button className="primary" onClick={submitMock}>
                Submit {mockType === "exam" ? "Mock Exam" : "Mock Test"}
              </button>
            </div>
          )}
        </section>
      )}

      {page === "progress" && (
        <section className="page">
          <h1>Progress Tracking</h1>
          <p className="subtitle">
            See how much you have completed and whether you are on track before your exam date.
          </p>

          <div className={studyPlan.onTrack ? "status-card on-track" : "status-card behind"}>
            <h2>{studyPlan.onTrack ? "You are on track 🌟" : "You are slightly behind 💪"}</h2>
            <p>{smartGuidance}</p>
          </div>

          <div className="progress-summary">
            <h2>Overall Progress: {studyPlan.overallPercent}%</h2>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${studyPlan.overallPercent}%` }}
              ></div>
            </div>
          </div>

          <div className="progress-list">
            {categoryList.map((category) => {
              const completed = progress[category.key] || 0;
              const total = currentExam.total[category.key];
              const percent = Math.min(100, Math.round((completed / total) * 100));

              return (
                <div className="progress-item" key={category.key}>
                  <div>
                    <strong>{category.label}</strong>
                    <p>
                      {completed} / {total} {category.unit}
                    </p>
                  </div>

                  <div className="small-progress">
                    <div style={{ width: `${percent}%` }}></div>
                  </div>

                  <span>{percent}%</span>
                </div>
              );
            })}
          </div>

          <div className="history-grid">
            <div className="panel">
              <h2>Mini Quiz History</h2>
              {progress.quizScores.length === 0 ? (
                <p>No mini quiz completed yet.</p>
              ) : (
                <ul>
                  {progress.quizScores.map((result, index) => (
                    <li key={index}>
                      {result.date} — {result.target} — {result.score}%
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="panel">
              <h2>Mock Test / Exam History</h2>
              {progress.mockScores.length === 0 ? (
                <p>No mock test or mock exam completed yet.</p>
              ) : (
                <ul>
                  {progress.mockScores.map((result, index) => (
                    <li key={index}>
                      {result.date} — {result.type} — {result.target} — {result.score}%
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <button className="danger" onClick={resetProgress}>
            Reset Progress
          </button>
        </section>
      )}

      <footer>Copyright © 2026 SIN YI TSANG. All rights reserved.</footer>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <LevelUpLangApp />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
