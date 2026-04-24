import { Link } from "react-router-dom";

const BookCard = ({ book }) => {
  const info = book.volumeInfo;

  
  const favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];

  
  const isFavorite = favorites.some((b) => b.id === book.id);

  
  const toggleFavorite = () => {
    let updated;

    if (isFavorite) {
      
      updated = favorites.filter((b) => b.id !== book.id);
    } else {
     
      updated = [...favorites, book];
    }

    localStorage.setItem("favorites", JSON.stringify(updated));

    window.location.reload();
  };

  return (
    <div className="book-card">
      <h3>{info.title}</h3>

      <img src={info.imageLinks?.thumbnail} alt="" />

      <Link to={`/books/${book.id}`}>
        <button className="btn">View Details</button>
      </Link>

      <button className="btn fav-btn" onClick={toggleFavorite}>
        {isFavorite ? "💔 Remove" : "❤️ Favorite"}
      </button>
    </div>
  );
};

export default BookCard;