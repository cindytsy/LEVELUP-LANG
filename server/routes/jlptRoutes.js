import express from "express";
import axios from "axios";

const router = express.Router();

router.get("/vocabulary/:level", async (req, res) => {
  try {
    const level = req.params.level.toUpperCase(); // example: N5
    const levelNumber = level.replace("N", ""); // N5 becomes 5

    const response = await axios.get(
      `https://jlpt-vocab-api.vercel.app/api/words/all?level=${levelNumber}`
    );

    res.json({
      success: true,
      level,
      words: response.data,
    });
  } catch (error) {
    console.error("JLPT API Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch JLPT vocabulary",
    });
  }
});

export default router;
