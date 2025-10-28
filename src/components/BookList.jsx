import BookCard from "./BookCard";
import "../styles/BookList.css";

const BookList = ({ books }) => {
  if (!books.length) return <p className="no-books">No books found.</p>;

  return (
    <div className="book-list">
      {books.map((b) => (
        <BookCard key={b.key} book={b} />
      ))}
    </div>
  );
};

export default BookList;
