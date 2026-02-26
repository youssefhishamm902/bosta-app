import React from "react";
import { Link, useHistory } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/authSlice";

const Header = () => {
    const dispatch = useDispatch();
    const history = useHistory();
    const { isAuthenticated, user } = useSelector((state) => state.auth);
    const cartItems = useSelector((state) => state.cart.items);

    const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const handleLogout = () => {
        dispatch(logout());
        history.push("/login");
    };

    return (
        <header className="header">
            <div className="header__container">
                <Link to="/" className="header__logo">
                    🛒 ShopBosta
                </Link>

                <nav className="header__nav">
                    <Link to="/" className="header__nav-link">Products</Link>
                    <Link to="/cart" className="header__nav-link">
                        Cart
                        {totalCartItems > 0 && (
                            <span className="header__cart-badge">{totalCartItems}</span>
                        )}
                    </Link>
                    <Link to="/create" className="header__nav-link">New Product</Link>
                </nav>

                <div className="header__actions">
                    {isAuthenticated ? (
                        <>
                            <span className="header__username">Hi, {user?.username}</span>
                            <button className="btn btn--outline" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="btn btn--primary">Login</Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
