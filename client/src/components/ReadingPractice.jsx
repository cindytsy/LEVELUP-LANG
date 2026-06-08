import React, { useState } from "react";

function ReadingPractice({ questions = [], onComplete }) {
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

    alert(`Reading Practice Score: ${correct}/${questions.length}`);
    onComplete(correct);
    setAnswers({});
  }

  return (
    <div className="material-card">
      <h2>Reading Practice</h2>
      <p className="practice-intro">
        Read short passages and answer comprehension questions.
      </p>

      {questions.map((question, index) => (
        <div className="practice-question" key={index}>
          {question.passage && (
            <div className="passage-box">
              <strong>Passage</strong>
              <p>{question.passage}</p>
            </div>
          )}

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
        Submit Reading
      </button>
    </div>
  );
}

export default ReadingPractice;
