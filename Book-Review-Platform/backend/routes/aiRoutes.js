import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Default animated book cover (fallback)
const DEFAULT_COVER =
  "https://cdn-icons-png.flaticon.com/512/29/29302.png"; // cartoon-style book icon

const cache = {};

router.post("/recommend", async (req, res) => {
  try {
    const { mood } = req.body;
    if (!mood) return res.status(400).json({ error: "Mood is required" });

    if (cache[mood]) return res.json(cache[mood]);

    const prompt = `
    Recommend 15 books based on the mood "${mood}".
    Return JSON array with each object like:
    {
      "title": "Book Title",
      "author": "Author Name",
      "cover_image": "https://covers.openlibrary.org/b/isbn/[ISBN]-M.jpg or null if not found",
      "read_link": "Link to read/buy/free version (Open Library, Project Gutenberg, or Amazon)"
    }
    Return ONLY valid JSON array, no text or explanation.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
    });

    let text = response.choices[0].message.content;
    let books = [];

    try {
      books = JSON.parse(text);
    } catch {
      // if GPT gives text, try to clean it
      text = text.replace(/```json|```/g, "");
      books = JSON.parse(text);
    }

    // Add fallback cover image
    books = books.map((b) => ({
      ...b,
      cover_image: b.cover_image || DEFAULT_COVER,
    }));

    cache[mood] = books;
    res.json(books);
  } catch (err) {
    console.error("AI Error:", err);
    res.status(500).json({ error: "Failed to get recommendations" });
  }
});

export default router;
