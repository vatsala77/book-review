import React, { useContext, useState, useEffect } from "react";
import "./BookDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import Books from "./Books";
import axios from "axios";

const BookDisplay = ({ genre }) => {
  const { url, loading } = useContext(StoreContext);
  const [bookList, setBookList] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingBooks, setLoadingBooks] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchBooks = async () => {
      setLoadingBooks(true);
      try {
        let endpoint = `${url}/api/book/list?page=${page}&limit=${limit}`;

        if (searchQuery.trim()) {
          endpoint = `${url}/api/book/search?q=${encodeURIComponent(searchQuery)}`;
        }

        const res = await axios.get(endpoint);
        let books = res.data.data || res.data;

        if (genre && genre !== "All" && !searchQuery.trim()) {
          books = books.filter((b) => b.genre === genre);
        }

        setBookList(books);
        setTotalPages(res.data.totalPages || 1);
      } catch (err) {
        console.error("Error fetching books:", err);
        setBookList([]);
      } finally {
        setLoadingBooks(false);
      }
    };

    fetchBooks();
  }, [page, genre, limit, url, searchQuery]);

  return (
    <div className="book-display-container">
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Search by title, author, or genre..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {loading || loadingBooks ? (
        <p style={{ textAlign: "center", marginTop: "15px" }}>Loading books...</p>
      ) : bookList.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "15px" }}>No books found</p>
      ) : (
        <div className="book-list">
          {bookList.map((book) => (
            <Books
              key={book._id}
              id={book._id}
              name={book.title}
              author={book.author}
              genre={book.genre}
              published_year={book.publishedYear}
              description={book.description}
              image={book.image ? `${url}/uploads/${book.image}` : null}
            />
          ))}
        </div>
      )}

      {!searchQuery.trim() && genre === "All" && (
        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage((prev) => prev - 1)}>
            Prev
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default BookDisplay;
