import { useState } from "react";
import SearchBar from "../components/SearchBar";
import BookList from "../components/BookList";
import { fetchBooks } from "../api/openLibraryAPI";
import "../App";

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true);
    const data = await fetchBooks(query);
    setBooks(data);
    setLoading(false);
  };

  return (
    <div className="home">
      <h1>📚 Book Finder</h1>
      <SearchBar onSearch={handleSearch} />
      {loading ? <p>Loading...</p> : <BookList books={books} />}
    </div>
  );
};

export default Home;
