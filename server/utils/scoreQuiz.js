export const scoreQuiz = (questions, submittedAnswers) => {
  const answerMap = new Map(submittedAnswers.map((answer) => [String(answer.questionId), answer.selectedAnswer]));

  const answers = questions.map((question) => {
    const selectedAnswer = answerMap.get(String(question._id)) || '';
    const isCorrect = selectedAnswer === question.correctAnswer;

    return {
      question: question._id,
      selectedAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect,
    };
  });

  const correctCount = answers.filter((answer) => answer.isCorrect).length;
  const totalQuestions = questions.length;
  const score = totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);

  return { answers, correctCount, totalQuestions, score };
};
