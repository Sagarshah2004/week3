import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("react");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return; 

    setLoading(true);

    axios
      .get(`https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=10`)
      .then((res) => {
        setBooks(res.data.items || []);
        setError("");
      })
      .catch(() => {
        setError("Failed to fetch books. Try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [query]);

  return (
    <div className="container">
      <h2>Books</h2>

      <input
        className="search-box"
        type="text"
        placeholder="Search books..."
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <h3>Loading...</h3>}

      {error && <h3>{error}</h3>}

      <div className="book-grid">
        {books.map((book) => (
            <BookCard key={book.id} book={book} />
        ))}
       </div>
    </div>
  );
};

export default Home;