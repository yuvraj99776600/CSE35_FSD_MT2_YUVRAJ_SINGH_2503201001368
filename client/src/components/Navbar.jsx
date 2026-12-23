import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";

function Navbar({ cartCount }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          Shopping Cart
        </Link>
        <SearchBar />
        <Link to="/cart" className="cart-link">
          Cart <span className="cart-count">{cartCount}</span>
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
