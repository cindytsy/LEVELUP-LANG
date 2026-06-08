import React, { useState } from "react";

function GrammarPractice({ questions = [], onComplete }) {
  const [answers, setAnswers] = useState({});

  function chooseAnswer(index, answer) {
    setAnswers((prev) => ({
      ...prev,
      [index]: answer,
    }));
  }

  function submitPractice() {
    let correct = 0;

    questions.forEach((question, index) => {
      if (answers[index] === question.answer) {
        correct += 1;
      }
    });

    alert(`Grammar Practice Score: ${correct}/${questions.length}`);
    onComplete(correct);
    setAnswers({});
  }

  return (
    <div className="material-card">
      <h2>Grammar Practice</h2>
      <p className="practice-intro">
        Strengthen grammar patterns that are relevant to your target exam level.
      </p>

      {questions.map((question, index) => (
        <div className="practice-question" key={index}>
          <h3>{question.question}</h3>

          <div className="practice-options">
            {question.options.map((option) => (
              <button
                key={option}
                className={answers[index] === option ? "selected" : ""}
                onClick={() => chooseAnswer(index, option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}

      <button className="primary" onClick={submitPractice}>
        Submit Grammar
      </button>
    </div>
  );
}

export default GrammarPractice;
