import React, { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import "./Review.css";

const Review = () => {
  const { id } = useParams();
  const { url, token } = useContext(StoreContext);

  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [avgRating, setAvgRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookAndReviews = async () => {
      try {

        const bookRes = await axios.get(`${url}/api/book/${id}`);
        setBook(bookRes.data);


        const reviewsRes = await axios.get(`${url}/api/review/book/${id}`);
        setReviews(reviewsRes.data.reviews);
        setAvgRating(reviewsRes.data.avgRating);
      } catch (err) {
        console.error(err);
        setError("Failed to load book or reviews");
      }
    };

    fetchBookAndReviews();
  }, [id, url]);


  if (error) return <p>{error}</p>;
  if (!book) return <p>Loading book...</p>;


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      setError("You must be logged in to submit a review");
      return;
    }
    if (!reviewText || rating === 0) {
      setError("Please provide rating and text");
      return;
    }

    try {
      const res = await axios.post(
        `${url}/api/review/add/${id}`,
        { rating, text: reviewText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReviews([...reviews, res.data.data]);
      setAvgRating((prev) => (prev * reviews.length + rating) / (reviews.length + 1));
      setReviewText("");
      setRating(0);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to submit review");
    }
  };

  return (
    <div className="review-page">
      <div className="book-details-wrapper">
        <img
          src={book.image ? `${url}/uploads/${book.image}` : "/default-book.png"}
          alt={book.title}
          className="review-img"
        />
        <div className="review-info">
          <h2>{book.title}</h2>
          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>Genre:</strong> {book.genre}</p>
          <p><strong>Published Year:</strong> {book.publishedYear}</p>
          <p><strong>Average Rating:</strong> {avgRating.toFixed(1)} / 5</p>
          <p><strong>Description:</strong> {book.description}</p>

          <form onSubmit={handleSubmit} className="review-form">
            <div className="star-rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={star <= rating ? "star filled" : "star"}
                  onClick={() => setRating(star)}
                >
                  &#9733;
                </span>
              ))}
            </div>
            <textarea
              placeholder="Write your review..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              rows={4}
            />
            <button type="submit">Submit Review</button>
          </form>
        </div>
      </div>

      <div className="reviews-list">
        <h3>User Reviews</h3>
        {reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          reviews.map((rev) => (
            <div key={rev._id} className="user-review">
              <div className="user-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={star <= rev.rating ? "star filled" : "star"}
                  >
                    &#9733;
                  </span>
                ))}
              </div>
              <p><strong>{rev.user?.name}:</strong> {rev.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Review;
