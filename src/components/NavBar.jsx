import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            {/* Logo */}
            <div className="logo">ShopEase</div>

            {/* Menu Links */}
            <ul className="nav-links">
                <li>Home</li>
                <li>Products</li>
                <li>Categories</li>
                <li>Contact</li>
            </ul>

            {/* Right Section */}
            <div className="nav-right">
                <input
                    type="text"
                    placeholder="Search products..."
                    className="search-box"
                />
                <button className="cart-btn">🛒 Cart</button>
                <button className="login-btn">Login</button>
            </div>
        </nav>
    );
}

export default Navbar;
