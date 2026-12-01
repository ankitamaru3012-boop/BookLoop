
import "./Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">

        <div>
          <h3>BookLoop</h3>
          <p>Give Books a Second Life.</p>
          <p>
            Discover, exchange and share books
            with your community.
          </p>
        </div>

        <div>
          <h5>Explore</h5>
          <p><Link to="/browse-books">Browse Books</Link></p>
          <p><Link to="/browse-books?type=Exchange">Exchange</Link></p>
          <p><Link to="/browse-books?type=Donation">Donation</Link></p>
          <p><Link to="/browse-books?type=Selling">Low-cost Selling</Link></p>
        </div>

        <div>
          <h5>Quick Links</h5>
          <p><Link to="/list-book">List a Book</Link></p>
          <p><Link to="/my-requests">My Requests</Link></p>
          <p><Link to="/received-requests">Received Requests</Link></p>
          <p><Link to="/">Home</Link></p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 BookLoop. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
