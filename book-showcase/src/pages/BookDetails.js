import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const BookDetail = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    axios
      .get(`https://www.googleapis.com/books/v1/volumes/${id}`)
      .then((res) => setBook(res.data));
  }, [id]);

  if (!book) return <h2>Loading...</h2>;

  return (
    <div className="container">
      <h2>{book.volumeInfo.title}</h2>
      <p>{book.volumeInfo.description}</p>
    </div>
  );
};

export default BookDetail;