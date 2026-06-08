const levelDifficulty = {
  N5: 1,
  N4: 1.2,
  N3: 1.5,
  N2: 1.9,
  N1: 2.4,
  A1: 1,
  A2: 1.2,
  B1: 1.5,
  B2: 1.8,
  C1: 2.2,
  C2: 2.5,
  IELTS_5: 1.3,
  IELTS_6: 1.6,
  IELTS_7: 2,
  IELTS_8: 2.3,
};

const focusAreas = [
  'Build core vocabulary and review exam format',
  'Strengthen grammar patterns and sentence accuracy',
  'Practise reading speed and comprehension',
  'Improve listening accuracy and note-taking',
  'Complete mixed-topic quizzes and review mistakes',
  'Simulate exam timing with mock tests',
];

export const calculateWeeksUntilDeadline = (deadline) => {
  const today = new Date();
  const examDate = new Date(deadline);
  const diffMs = examDate - today;
  const diffWeeks = Math.ceil(diffMs / (1000 * 60 * 60 * 24 * 7));
  return Math.max(diffWeeks, 1);
};

export const generateStudyPlan = ({ level, deadline, weeklyHours }) => {
  const weeks = Math.min(calculateWeeksUntilDeadline(deadline), 52);
  const difficulty = levelDifficulty[level] || 1.5;
  const intensity = Math.max(1, Math.round(weeklyHours * difficulty));

  return Array.from({ length: weeks }, (_, index) => {
    const week = index + 1;
    const isMockWeek = week % 4 === 0 || week === weeks;
    const finalPhaseMultiplier = week > weeks * 0.75 ? 1.25 : 1;

    return {
      week,
      vocabulary: Math.round(intensity * 18 * finalPhaseMultiplier),
      grammar: Math.round(intensity * 4 * finalPhaseMultiplier),
      reading: Math.max(2, Math.round(intensity * 1.5)),
      listening: Math.max(2, Math.round(intensity * 1.2)),
      quizzes: Math.max(2, Math.round(intensity / 2)),
      mockTests: isMockWeek ? 1 : 0,
      focus: focusAreas[index % focusAreas.length],
    };
  });
};
