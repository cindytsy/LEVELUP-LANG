import { useEffect, useState } from 'react';
import api from '../services/api.js';
import { categories, examOptions } from '../data/examOptions.js';

const initialForm = {
  exam: 'JLPT',
  level: 'N3',
  category: 'vocabulary',
  prompt: '',
  optionsText: 'Option A\nOption B\nOption C\nOption D',
  correctAnswer: '',
  explanation: '',
  difficulty: 'medium',
};

function ManageQuestions() {
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadQuestions = async () => {
    const { data } = await api.get('/questions/admin');
    setQuestions(data);
  };

  useEffect(() => {
    loadQuestions().catch(() => setError('Could not load questions.'));
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === 'exam') {
      setForm({ ...form, exam: value, level: examOptions[value][0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    const options = form.optionsText.split('\n').map((option) => option.trim()).filter(Boolean);

    try {
      await api.post('/questions', {
        exam: form.exam,
        level: form.level,
        category: form.category,
        prompt: form.prompt,
        options,
        correctAnswer: form.correctAnswer,
        explanation: form.explanation,
        difficulty: form.difficulty,
      });
      setMessage('Question added successfully.');
      setForm(initialForm);
      await loadQuestions();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add question.');
    }
  };

  const handleDelete = async (id) => {
    await api.delete(`/questions/${id}`);
    setQuestions(questions.filter((question) => question._id !== id));
  };

  return (
    <section className="page-section">
      <div className="page-heading">
        <p className="eyebrow">Admin CRUD feature</p>
        <h1>Manage Questions</h1>
        <p>Add and delete exam-focused practice questions.</p>
      </div>

      <form className="form-card admin-form" onSubmit={handleSubmit}>
        {message && <p className="success-box">{message}</p>}
        {error && <p className="error-box">{error}</p>}
        <div className="form-grid">
          <label>
            Exam
            <select name="exam" value={form.exam} onChange={handleChange}>
              {Object.keys(examOptions).map((exam) => <option key={exam} value={exam}>{exam}</option>)}
            </select>
          </label>
          <label>
            Level
            <select name="level" value={form.level} onChange={handleChange}>
              {examOptions[form.exam].map((level) => <option key={level} value={level}>{level}</option>)}
            </select>
          </label>
          <label>
            Category
            <select name="category" value={form.category} onChange={handleChange}>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label>
            Difficulty
            <select name="difficulty" value={form.difficulty} onChange={handleChange}>
              <option value="easy">easy</option>
              <option value="medium">medium</option>
              <option value="hard">hard</option>
            </select>
          </label>
        </div>
        <label>
          Prompt
          <textarea name="prompt" value={form.prompt} onChange={handleChange} required />
        </label>
        <label>
          Options, one per line
          <textarea name="optionsText" value={form.optionsText} onChange={handleChange} required />
        </label>
        <label>
          Correct answer
          <input name="correctAnswer" value={form.correctAnswer} onChange={handleChange} required />
        </label>
        <label>
          Explanation
          <textarea name="explanation" value={form.explanation} onChange={handleChange} />
        </label>
        <button className="primary-button" type="submit">Add question</button>
      </form>

      <div className="question-table">
        {questions.map((question) => (
          <article key={question._id} className="question-row">
            <div>
              <strong>{question.exam} {question.level} · {question.category}</strong>
              <p>{question.prompt}</p>
              <small>Answer: {question.correctAnswer}</small>
            </div>
            <button className="danger-button" onClick={() => handleDelete(question._id)}>Delete</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ManageQuestions;
