function StudyPlanCard({ task }) {
  if (!task) return null;

  return (
    <article className="plan-card">
      <div className="plan-week">Week {task.week}</div>
      <h3>{task.focus}</h3>
      <ul>
        <li>{task.vocabulary} vocabulary items</li>
        <li>{task.grammar} grammar points</li>
        <li>{task.reading} reading practices</li>
        <li>{task.listening} listening practices</li>
        <li>{task.quizzes} quizzes</li>
        <li>{task.mockTests} mock tests</li>
      </ul>
    </article>
  );
}

export default StudyPlanCard;
