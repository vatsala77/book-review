import express from "express";
import Book from "../models/Book.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import multer from "multer";
import path from "path";
import {searchBooks} from '../controllers/bookController.js'

const bookrouter = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

bookrouter.get("/search", searchBooks);

bookrouter.post(
  "/add",
  authMiddleware,
  upload.single("image"),
  async (req, res) => {
    try {
      const { title, author, description, genre, publishedYear } = req.body;
      if (!title || !author || !description) {
        return res
          .status(400)
          .json({ message: "Title, author, and description are required" });
      }

      const image = req.file ? req.file.filename : null;

      const book = new Book({
        title,
        author,
        description,
        genre,
        publishedYear,
        createdBy: req.user,
        image,
      });

      await book.save();
      res.status(201).json({ message: "Book added", data: book });
    } catch (err) {
      console.error("Error adding book:", err);
      res.status(500).json({ message: err.message });
    }
  }
);


bookrouter.get("/list", async (req, res) => {
  try {
    let { page = 1, limit = 5 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const totalBooks = await Book.countDocuments();
    const totalPages = Math.ceil(totalBooks / limit);

    const books = await Book.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ data: books, totalBooks, totalPages });
  } catch (err) {
    console.error("Error fetching books:", err);
    res.status(500).json({ message: err.message });
  }
});

bookrouter.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    console.error("Error fetching book by ID:", err);
    res.status(500).json({ message: err.message });
  }
});


export default bookrouter;
