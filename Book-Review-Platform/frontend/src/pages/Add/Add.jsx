import React, { useState, useContext } from "react";
import axios from "axios";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";

const AddBook = () => {
  const { token, url } = useContext(StoreContext);
  const navigate = useNavigate();

  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    description: "",
    genre: "",
    publishedYear: "",
  });
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setBookData({ ...bookData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!token) {
      setError("You must be logged in to add a book");
      return;
    }

    const formData = new FormData();
    for (let key in bookData) {
      formData.append(key, bookData[key]);
    }
    if (image) formData.append("image", image);

    try {
      await axios.post(`${url}/api/book/add`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setSuccess("Book added successfully!");
      setBookData({ title: "", author: "", description: "", genre: "", publishedYear: "" });
      setImage(null);
      navigate("/");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h2>Add a New Book</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input type="text" name="title" placeholder="Book Title" value={bookData.title} onChange={handleChange} required />
        <input type="text" name="author" placeholder="Author" value={bookData.author} onChange={handleChange} required />
        <textarea name="description" placeholder="Description" value={bookData.description} onChange={handleChange} rows={4} required />
        <input type="text" name="genre" placeholder="Genre" value={bookData.genre} onChange={handleChange} />
        <input type="number" name="publishedYear" placeholder="Published Year" value={bookData.publishedYear} onChange={handleChange} />
        <input type="file" onChange={handleImageChange} accept="image/*" />
        <button type="submit" style={{ padding: "10px", fontSize: "16px", cursor: "pointer" }}>Add Book</button>
      </form>
    </div>
  );
};

export default AddBook;
