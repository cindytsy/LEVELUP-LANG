import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Question from '../models/Question.js';

dotenv.config();

const questions = [
  {
    exam: 'JLPT',
    level: 'N3',
    category: 'vocabulary',
    prompt: 'Choose the closest meaning of「準備」.',
    options: ['preparation', 'conversation', 'arrival', 'mistake'],
    correctAnswer: 'preparation',
    explanation: '準備 means preparation or to prepare.',
    difficulty: 'easy',
  },
  {
    exam: 'JLPT',
    level: 'N3',
    category: 'grammar',
    prompt: 'Choose the correct sentence pattern: 雨が降っている___、出かけません。',
    options: ['ので', 'まで', 'より', 'だけ'],
    correctAnswer: 'ので',
    explanation: 'ので indicates reason: because it is raining.',
    difficulty: 'medium',
  },
  {
    exam: 'JLPT',
    level: 'N3',
    category: 'reading',
    prompt: 'A notice says the library is closed on Monday. When can you not use the library?',
    options: ['Monday', 'Tuesday', 'Friday', 'Sunday'],
    correctAnswer: 'Monday',
    explanation: 'The notice directly states that the library is closed on Monday.',
    difficulty: 'easy',
  },
  {
    exam: 'JLPT',
    level: 'N2',
    category: 'vocabulary',
    prompt: 'Choose the closest meaning of「改善」.',
    options: ['improvement', 'permission', 'confusion', 'memory'],
    correctAnswer: 'improvement',
    explanation: '改善 means improvement.',
    difficulty: 'medium',
  },
  {
    exam: 'JLPT',
    level: 'N2',
    category: 'grammar',
    prompt: 'Choose the best phrase: 努力した___、結果が出なかった。',
    options: ['にもかかわらず', 'について', 'として', 'によって'],
    correctAnswer: 'にもかかわらず',
    explanation: 'にもかかわらず means despite / although.',
    difficulty: 'hard',
  },
  {
    exam: 'IELTS',
    level: 'IELTS_7',
    category: 'vocabulary',
    prompt: 'Choose the best synonym for “significant”.',
    options: ['important', 'tiny', 'ordinary', 'unclear'],
    correctAnswer: 'important',
    explanation: 'Significant often means important or meaningful.',
    difficulty: 'easy',
  },
  {
    exam: 'IELTS',
    level: 'IELTS_7',
    category: 'grammar',
    prompt: 'Choose the correct sentence.',
    options: [
      'She has lived in Canada for five years.',
      'She live in Canada for five years.',
      'She living in Canada for five years.',
      'She has live in Canada since five years.',
    ],
    correctAnswer: 'She has lived in Canada for five years.',
    explanation: 'Present perfect is used with “for” and a duration.',
    difficulty: 'medium',
  },
];

const seed = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing. Add it to server/.env before running seed.');
    }

    await mongoose.connect(process.env.MONGO_URI);
    await User.deleteMany({});
    await Question.deleteMany({});

    await User.create({
      name: 'Admin User',
      email: 'admin@leveluplang.com',
      password: 'Admin123!',
      role: 'admin',
    });

    await Question.insertMany(questions);

    console.log('Seed completed successfully.');
    console.log('Admin email: admin@leveluplang.com');
    console.log('Admin password: Admin123!');
    process.exit(0);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

seed();
