import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "./BookDetails.css";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost/BookLoop/backend/api/get_books.php")
      .then((response) => {
        const selectedBook = response.data.find((item) => item.book_id == id);
        setBook(selectedBook);
      })
      .catch((error) => {
        console.log("Error fetching book details:", error);
      });
  }, [id]);

  if (!book) {
    return <h3 className="text-center mt-5">Loading book details...</h3>;
  }

  function handleSendRequest() {
    const formData = new FormData();

    formData.append("book_id", book.book_id);

    axios
      .post("http://localhost/BookLoop/backend/api/send_request.php", formData)
      .then((response) => {
        alert(response.data.message);
      })
      .catch((error) => {
        console.log("Request error:", error);
        alert("Something went wrong. Please try again.");
      });
  }
  return (
    <div>
      <Header />

      <div className="container my-5">
        <div className="mb-4">
          <Link to="/browse-books" className="back-btn">
            ← Back to Browse Books
          </Link>
        </div>
        <div className="row book-details-card">
          <div className="col-md-5">
            <div className="details-image">
              {book.image ? (
                <img
                  src={
                    book.image && book.image.startsWith("http")
                      ? book.image
                      : `http://localhost/BookLoop/backend/${book.image}`
                  }
                  alt={book.title}
                />  
              ) : (
                <span>📖</span>
              )}
            </div>
          </div>

          <div className="col-md-7">
            <div className="details-info">
              <span className="details-category">{book.category}</span>

              <h2>{book.title}</h2>

              <p className="details-author">By {book.author}</p>

              <div className="details-type">{book.book_type}</div>

              <h3 className="details-price">
                {Number(book.price) === 0 ? "Free" : `₹${book.price}`}
              </h3>

              <h5>About this book</h5>

              <p className="details-description">
                {book.description || "No description available."}
              </p>

              <p className="details-status">Status: {book.status}</p>

              <button className="send-request-btn" onClick={handleSendRequest}>
                Send Request
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default BookDetails;
