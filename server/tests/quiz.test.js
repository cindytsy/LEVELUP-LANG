import request from 'supertest';
import app from '../app.js';
import User from '../models/User.js';
import Question from '../models/Question.js';
import generateToken from '../utils/generateToken.js';

describe('Quiz API', () => {
  test('submits quiz answers and returns score', async () => {
    const user = await User.create({
      name: 'Quiz User',
      email: 'quiz@example.com',
      password: 'password123',
    });

    const token = generateToken(user._id);

    const question = await Question.create({
      exam: 'JLPT',
      level: 'N3',
      category: 'vocabulary',
      prompt: 'Choose meaning of 準備',
      options: ['preparation', 'mistake', 'arrival', 'meeting'],
      correctAnswer: 'preparation',
    });

    const res = await request(app)
      .post('/api/quizzes/submit')
      .set('Authorization', `Bearer ${token}`)
      .send({
        exam: 'JLPT',
        level: 'N3',
        category: 'vocabulary',
        answers: [{ questionId: question._id, selectedAnswer: 'preparation' }],
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.score).toBe(100);
    expect(res.body.correctCount).toBe(1);
  });
});
