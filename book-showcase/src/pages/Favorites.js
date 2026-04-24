const Favorites = () => {
  const favs = JSON.parse(localStorage.getItem("favorites")) || [];

  return (
    <div className="container">
      <h2>Favorites</h2>

      {favs.map((book) => (
        <div key={book.id}>{book.volumeInfo.title}</div>
      ))}
    </div>
  );
};

export default Favorites;