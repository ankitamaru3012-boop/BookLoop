import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import "./ListBook.css";
import { useState } from "react";
import axios from "axios";
function ListBook() {
  
async function handleSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.target);

  try {
    const response = await axios.post(
      "http://localhost/BookLoop/backend/api/add_book.php",
      formData
    );

    console.log("PHP Response:", response.data);

    if (response.data.message) {
      alert(response.data.message);
    } else {
      alert("Unexpected response from server. Check console.");
    }

    if (response.data.success) {
      event.target.reset();
      setImagePreview(null);
    }

  } catch (error) {
    console.log("Error:", error);
    alert("Something went wrong while adding the book.");
  }
}

const [imagePreview, setImagePreview] = useState(null);

function handleImageChange(event) {
  const file = event.target.files[0];

  if (file && file.type.startsWith("image/")) {
    setImagePreview(URL.createObjectURL(file));
  } else {
    setImagePreview(null);
  }
}

  return (
    <div>
      <Header />

      <div className="container-fluid mt-4">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-2">
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className="col-md-10">
            <div className="list-book-container">
              <h2>List Your Book</h2>
              <p>Give your book a new home. Share it with the community!</p>

              <form className="list-book-card" onSubmit={handleSubmit}>
                <h4>Book Information</h4>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label>Book Title</label>
                    <input
                      type="text"
                      name="title"
                      className="form-control"
                      placeholder="e.g. Atomic Habits"
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Author</label>
                    <input
                      type="text"
                      name="author"
                      className="form-control"
                      placeholder="Enter author name"
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Category</label>
                    <input
                      type="text"
                      name="category"
                      className="form-control"
                      placeholder="e.g. Self-Help"
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label>Listing Type</label>
                    <select name="book_type" className="form-select" required>
                      <option value="">Select listing type</option>
                      <option value="Exchange">Exchange</option>
                      <option value="Donation">Donation</option>
                      <option value="Selling">Selling</option>
                    </select>
                  </div>

                  <div className="col-12 mb-3">
                    <label>Description</label>
                   <textarea
  name="description"
  className="form-control"
  rows="4"
  placeholder="Tell us something about your book..."
  required
/>
                  </div>

                  <div className="col-12 mb-3">
                    <label htmlFor="image">Book Cover Image</label>

                    <div className="image-upload">
                      <input
                        type="file"
                        name="image"
                        id="image"
                        className="form-control"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageChange}
                        required
                      />
                      <p className="mt-2">
                        Upload a clear picture of your book cover.
                      </p>
                      {imagePreview && (
                        <div className="mt-3">
                          <img
                            src={imagePreview}
                            alt="Book Preview"
                            width="150"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label>Price (₹)</label>
                    <input
                      name="price"                    
                      type="number"
                      className="form-control"
                      placeholder="Enter price"
                      min={0}
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="add-book-btn">
                  Add Book
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ListBook;
