import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const StoreContext = createContext(null);

const StoreContextProvider = ({ children }) => {
  const [book_list, setBookList] = useState([]);
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [loading, setLoading] = useState(true);
  const url = "http://localhost:4000";

  const fetch_book_list = async (page = 1, limit = 5) => {
    try {
      const res = await axios.get(`${url}/api/book/list?page=${page}&limit=${limit}`);
      setBookList(res.data.data);
      console.log("Books fetched:", res.data);
      return {
        totalBooks: res.data.totalBooks,
        totalPages: res.data.totalPages,
      };
    } catch (err) {
      console.error("Error fetching books:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch_book_list(1, 5);
  }, []);



  const contextValue = {
    book_list,
    url,
    token,
    setToken,
    loading,
    fetch_book_list
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
