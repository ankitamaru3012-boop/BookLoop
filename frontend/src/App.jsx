
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BrowseBooks from "./pages/BrowseBooks";
import ListBook from "./pages/ListBook";
import BookDetails from "./pages/BookDetails";
import MyRequests from "./pages/MyRequests";
import ReceivedRequests from "./pages/ReceivedRequests";

function App() {
  return (
    <BrowserRouter>
      <div className="bookloop">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse-books" element={<BrowseBooks />} />
          <Route path="/list-book" element={<ListBook />} />
          <Route path="/book-details/:id" element={<BookDetails />} />
          <Route path="/my-requests" element={<MyRequests />} />
          <Route path="/received-requests" element={<ReceivedRequests />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
