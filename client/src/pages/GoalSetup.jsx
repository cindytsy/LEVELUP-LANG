import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { examOptions } from '../data/examOptions.js';

function getDefaultDeadline() {
  const date = new Date();
  date.setMonth(date.getMonth() + 6);
  return date.toISOString().split('T')[0];
}

function GoalSetup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    exam: 'JLPT',
    level: 'N3',
    deadline: getDefaultDeadline(),
    weeklyHours: 8,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const levels = useMemo(() => examOptions[form.exam] || [], [form.exam]);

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
    setLoading(true);

    try {
      await api.post('/study-goals', form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create study goal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="page-section narrow">
      <div className="page-heading">
        <p className="eyebrow">Personalized plan generator</p>
        <h1>Create your exam goal</h1>
        <p>Choose your target exam and deadline. The backend will generate weekly study targets for your dashboard.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        {error && <p className="error-box">{error}</p>}
        <label>
          Exam
          <select name="exam" value={form.exam} onChange={handleChange}>
            {Object.keys(examOptions).map((exam) => (
              <option key={exam} value={exam}>{exam}</option>
            ))}
          </select>
        </label>
        <label>
          Target level
          <select name="level" value={form.level} onChange={handleChange}>
            {levels.map((level) => (
              <option key={level} value={level}>{level.replace('_', ' ')}</option>
            ))}
          </select>
        </label>
        <label>
          Exam deadline
          <input name="deadline" type="date" value={form.deadline} onChange={handleChange} required />
        </label>
        <label>
          Study hours per week
          <input name="weeklyHours" type="number" min="1" max="40" value={form.weeklyHours} onChange={handleChange} required />
        </label>
        <button className="primary-button full" type="submit" disabled={loading}>
          {loading ? 'Generating...' : 'Generate study plan'}
        </button>
      </form>
    </section>
  );
}

export default GoalSetup;
