import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import authRoutes from './routes/authRoutes.js';
import studyGoalRoutes from './routes/studyGoalRoutes.js';
import questionRoutes from './routes/questionRoutes.js';
import quizRoutes from './routes/quizRoutes.js';
import aiRoutes from "./routes/aiRoutes.js";
import jlptRoutes from "./routes/jlptRoutes.js";
import exampleRoutes from "./routes/exampleRoutes.js";
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

const app = express();

const allowedOrigin = process.env.CLIENT_URL || 'https://levelup-lang.onrender.com';

app.use(helmet());
app.use(cors({ origin: allowedOrigin, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 120,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.use('/api/auth', authRoutes);
app.use('/api/study-goals', studyGoalRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/quizzes', quizRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/jlpt", jlptRoutes);
app.use("/api/examples", exampleRoutes);

app.get("/api", (req, res) => {
  res.json({
    message: "LEVELUP LANG API is running successfully!"
  });
});

app.use(notFound);
app.use(errorHandler);

export default app;
