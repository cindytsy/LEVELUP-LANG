import express from "express";
import axios from "axios";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { word } = req.query;

    if (!word) {
      return res.status(400).json({
        success: false,
        message: "Word is required",
      });
    }

    const response = await axios.get("https://api.tatoeba.org/v1/sentences", {
      params: {
        lang: "jpn",
        q: word,
        "trans:lang": "eng",
        showtrans: "matching",
        limit: 5,
      },
    });

    res.json({
      success: true,
      word,
      examples: response.data,
    });
  } catch (error) {
    console.error("Tatoeba API Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch example sentences",
    });
  }
});

export default router;
