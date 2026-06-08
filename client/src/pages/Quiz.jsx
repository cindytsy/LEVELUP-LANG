import { useEffect, useState } from 'react';
import api from '../services/api.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import QuizCard from '../components/QuizCard.jsx';
import { categories } from '../data/examOptions.js';

function Quiz() {
  const [goal, setGoal] = useState(null);
  const [category, setCategory] = useState('vocabulary');
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadQuestions = async (activeGoal, activeCategory) => {
    if (!activeGoal) return;

    setLoading(true);
    setError('');
    setResult(null);
    setAnswers({});

    try {
      const { data } = await api.get('/questions', {
        params: {
          exam: activeGoal.exam,
          level: activeGoal.level,
          category: activeCategory,
          limit: 10,
        },
      });
      setQuestions(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load questions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialize = async () => {
      try {
        const { data } = await api.get('/study-goals/current');
        setGoal(data);
        await loadQuestions(data, category);
      } catch (err) {
        setError(err.response?.data?.message || 'Please create a study goal first.');
        setLoading(false);
      }
    };

    initialize();
  }, []);

  const handleCategoryChange = async (event) => {
    const nextCategory = event.target.value;
    setCategory(nextCategory);
    await loadQuestions(goal, nextCategory);
  };

  const handleSelect = (questionId, selectedAnswer) => {
    setAnswers({ ...answers, [questionId]: selectedAnswer });
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');

    try {
      const payload = {
        exam: goal.exam,
        level: goal.level,
        category,
        answers: questions.map((question) => ({
          questionId: question._id,
          selectedAnswer: answers[question._id] || '',
        })),
      };

      const { data } = await api.post('/quizzes/submit', payload);
      setResult(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not submit quiz.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading quiz..." />;

  return (
    <section className="page-section">
      <div className="page-heading split-heading">
        <div>
          <p className="eyebrow">Exam-focused practice</p>
          <h1>Quiz</h1>
          {goal && <p>{goal.exam} {goal.level}</p>}
        </div>
        <label className="inline-select">
          Category
          <select value={category} onChange={handleCategoryChange}>
            {categories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      {error && <p className="error-box page-message">{error}</p>}

      {!goal ? (
        <div className="empty-state">
          <h2>Create a study goal first</h2>
          <p>The quiz uses your current exam and level to find questions.</p>
        </div>
      ) : questions.length === 0 ? (
        <div className="empty-state">
          <h2>No questions found</h2>
          <p>Try another category or add more questions as an admin.</p>
        </div>
      ) : (
        <>
          <div className="quiz-list">
            {questions.map((question) => (
              <QuizCard
                key={question._id}
                question={question}
                selectedAnswer={answers[question._id]}
                onSelect={handleSelect}
              />
            ))}
          </div>

          <button className="primary-button" onClick={handleSubmit} disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit quiz'}
          </button>

          {result && (
            <div className="result-panel">
              <p className="eyebrow">Quiz result</p>
              <h2>{result.score}%</h2>
              <p>{result.correctCount} out of {result.totalQuestions} answers correct.</p>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Quiz;
