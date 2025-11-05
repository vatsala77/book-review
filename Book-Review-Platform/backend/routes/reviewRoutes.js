import express from "express";
import Review from "../models/Review.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const reviewrouter = express.Router();

reviewrouter.post("/add/:bookId", authMiddleware, async (req, res) => {
  try {
    const { rating, text } = req.body;
    if (!rating || !text) return res.status(400).json({ message: "Rating and text are required" });

    const review = new Review({
      book: req.params.bookId,
      user: req.user,
      rating,
      text,
    });

    await review.save();
    const populatedReview = await review.populate("user", "name");
    res.status(201).json({ message: "Review added", data: populatedReview });
  } catch (err) {
    console.error("Error adding review:", err);
    res.status(500).json({ message: err.message });
  }
});

reviewrouter.get("/book/:bookId", async (req, res) => {
  try {
    const reviews = await Review.find({ book: req.params.bookId })
      .populate("user", "name")
      .populate("book", "title image author genre publishedYear");

    const avgRating =
      reviews.reduce((sum, r) => sum + r.rating, 0) / (reviews.length || 1);

    res.json({ reviews, avgRating });
  } catch (err) {
    console.error("Error fetching reviews:", err);
    res.status(500).json({ message: err.message });
  }
});

reviewrouter.put("/edit/:id", authMiddleware, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });
    if (review.user.toString() !== req.user) return res.status(403).json({ message: "Not authorized" });

    Object.assign(review, req.body);
    await review.save();
    const populatedReview = await review.populate("user", "name");
    res.json({ message: "Review updated", data: populatedReview });
  } catch (err) {
    console.error("Error editing review:", err);
    res.status(500).json({ message: err.message });
  }
});

reviewrouter.delete("/delete/:id", authMiddleware, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });
    if (review.user.toString() !== req.user) return res.status(403).json({ message: "Not authorized" });

    await review.remove();
    res.json({ message: "Review deleted" });
  } catch (err) {
    console.error("Error deleting review:", err);
    res.status(500).json({ message: err.message });
  }
});

export default reviewrouter;
