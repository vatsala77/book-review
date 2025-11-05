import React, { useState } from "react";
import axios from "axios";

const AIRecommender = () => {
  const [mood, setMood] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleRecommend = async () => {
    if (!mood.trim()) {
      alert("Enter your mood first");
      return;
    }
    setLoading(true);
    setRecommendations([]);

    try {
      const res = await axios.post("http://localhost:4000/api/ai/recommend", { mood });
      setRecommendations(res.data || []); // directly array returned by backend
    } catch (err) {
      console.error(err);
      alert("Failed to get recommendations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#1e1e2f",
        color: "white",
        padding: "40px",
        textAlign: "center",
        borderRadius: "10px",
        margin: "40px auto",
        width: "80%",
        boxShadow: "0 0 15px rgba(0,0,0,0.3)",
      }}
    >
      <h2 style={{ fontSize: "24px", marginBottom: "20px" }}>AI Book Recommender</h2>

      <input
        type="text"
        value={mood}
        onChange={(e) => setMood(e.target.value)}
        placeholder="Enter your mood (e.g., happy, sad, romantic)"
        style={{
          padding: "10px",
          borderRadius: "6px",
          width: "70%",
          border: "1px solid #ccc",
          marginRight: "10px",
        }}
      />

      <button
        onClick={handleRecommend}
        disabled={loading}
        style={{
          backgroundColor: loading ? "#666" : "#ff3f81",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "6px",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Generating..." : "Get Recommendations"}
      </button>

      {recommendations.length > 0 && (
        <div
          style={{
            marginTop: "30px",
            backgroundColor: "#292943",
            padding: "20px",
            borderRadius: "8px",
            textAlign: "left",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "20px",
            }}
          >
            {recommendations.map((book, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: "#1e1e2f",
                  borderRadius: "8px",
                  padding: "10px",
                  textAlign: "center",
                  boxShadow: "0 0 5px rgba(255,255,255,0.1)",
                }}
              >
                <img
                  src={book.cover_image}
                  alt={book.title}
                  onError={(e) =>
                    (e.target.src = "https://cdn-icons-png.flaticon.com/512/29/29302.png")
                  }
                  style={{
                    width: "100%",
                    height: "250px",
                    objectFit: "cover",
                    borderRadius: "6px",
                  }}
                />
                <h4 style={{ marginTop: "10px", fontSize: "16px", color: "#ff8fab" }}>
                  {book.title}
                </h4>
                <p style={{ fontSize: "13px", color: "#ccc" }}>{book.author}</p>
                <a
                  href={book.read_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#4ea1ff", fontSize: "13px" }}
                >
                  Read / Buy
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIRecommender;
