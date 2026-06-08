import express from "express";
import OpenAI from "openai";

const router = express.Router();

router.post("/tutor", async (req, res) => {
  try {
    const { message, targetLevel } = req.body;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await openai.responses.create({
      model: "gpt-5.5",
      input: `
You are an AI language tutor for LEVELUP LANG.

The student is preparing for: ${targetLevel || "a language exam"}.

Help the student with:
- simple explanations
- quiz questions
- corrections
- learning feedback

Student message:
${message}
      `,
    });

    res.json({
      success: true,
      reply: response.output_text,
    });
  } catch (error) {
    console.error("OpenAI API Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get AI tutor response",
    });
  }
});

export default router;
