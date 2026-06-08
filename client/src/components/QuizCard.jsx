function QuizCard({ question, selectedAnswer, onSelect }) {
  return (
    <article className="quiz-card">
      <h3>{question.prompt}</h3>
      <div className="option-grid">
        {question.options.map((option) => (
          <button
            key={option}
            className={selectedAnswer === option ? 'option selected' : 'option'}
            onClick={() => onSelect(question._id, option)}
            type="button"
          >
            {option}
          </button>
        ))}
      </div>
    </article>
  );
}

export default QuizCard;
