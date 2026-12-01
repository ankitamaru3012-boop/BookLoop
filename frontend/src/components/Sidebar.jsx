import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h5>Explore</h5>

      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/browse-books">Browse Books</Link>
        </li>
        <li>
          <Link to="/browse-books?type=Exchange">Exchange</Link>
        </li>
        <li>
          <Link to="/browse-books?type=Donation">Donation</Link>
        </li>
        <li>
          <Link to="/browse-books?type=Selling">Low-cost Selling</Link>
        </li>
        <li>
          <Link to="/list-book">List a Book</Link>
        </li>
        <li>
          <Link to="/my-requests">My Requests</Link>
        </li>
        <li>
          <Link to="/received-requests">Received Requests</Link>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;
