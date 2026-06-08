import { Link } from 'react-router-dom';
import { CalendarCheck, LineChart, Target, Trophy } from 'lucide-react';

function Home() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <p className="eyebrow">Goal-based language exam preparation</p>
        <h1>Pass your target language exam with a clear study path.</h1>
        <p className="hero-copy">
          LEVELUP LANG helps learners choose an exam level, set a deadline, receive a personalized weekly plan, complete quizzes, and track progress before exam day.
        </p>
        <div className="hero-actions">
          <Link className="primary-button" to="/register">Start planning</Link>
          <Link className="secondary-button" to="/login">I already have an account</Link>
        </div>
      </div>

      <div className="feature-grid">
        <article>
          <Target />
          <h3>Target Exam</h3>
          <p>Choose JLPT, IELTS, TOEFL, TOPIK, DELF, HSK, and more.</p>
        </article>
        <article>
          <CalendarCheck />
          <h3>Smart Plan</h3>
          <p>Generate weekly goals based on your deadline and available study time.</p>
        </article>
        <article>
          <Trophy />
          <h3>Practice Quizzes</h3>
          <p>Complete exam-focused vocabulary, grammar, reading, and listening tasks.</p>
        </article>
        <article>
          <LineChart />
          <h3>Progress Insights</h3>
          <p>See your average score, weak areas, and recent quiz history.</p>
        </article>
      </div>
    </section>
  );
}

export default Home;
