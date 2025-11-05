import Book from "../models/Book.js";

export const searchBooks = async (req, res) => {
  try {
    const query = req.query.q || "";

    if (!query.trim()) {
      const books = await Book.find({});
      return res.json({ data: books });
    }

    const regex = new RegExp(query, "i");

    const books = await Book.find({
      $or: [
        { title: regex },
        { author: regex },
        { genre: regex },
      ],
    });

    res.json({ data: books });
  } catch (error) {
    console.error("Error searching books:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
