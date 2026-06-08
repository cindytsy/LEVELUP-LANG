import React, { useState } from "react";

function ListeningPractice({ questions = [], onComplete }) {
  const [answers, setAnswers] = useState({});
  const [showTranscript, setShowTranscript] = useState({});

  function chooseAnswer(index, answer) {
    setAnswers((prev) => ({
      ...prev,
      [index]: answer,
    }));
  }

  function toggleTranscript(index) {
    setShowTranscript((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  }

  function submitPractice() {
    let correct = 0;

    questions.forEach((question, index) => {
      if (answers[index] === question.answer) {
        correct += 1;
      }
    });

    alert(`Listening Practice Score: ${correct}/${questions.length}`);
    onComplete(correct);
    setAnswers({});
    setShowTranscript({});
  }

  return (
    <div className="material-card">
      <h2>Listening Practice</h2>
      <p className="practice-intro">
        Practice listening-style questions. You can reveal the transcript after trying.
      </p>

      {questions.map((question, index) => (
        <div className="practice-question" key={index}>
          <button
            className="audio-button"
            onClick={() => toggleTranscript(index)}
          >
            {showTranscript[index] ? "Hide Transcript" : "Show Transcript"}
          </button>

          {showTranscript[index] && question.transcript && (
            <div className="transcript-box">
              <strong>Transcript</strong>
              <p>{question.transcript}</p>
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
        Submit Listening
      </button>
    </div>
  );
}

export default ListeningPractice;
