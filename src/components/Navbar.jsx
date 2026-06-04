import { Link } from "react-router-dom";
import { useContext } from "react";

import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { cartItems } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="flex flex-col md:flex-row justify-between items-center px-8 py-4 bg-amber-800 text-white gap-4">
      <h2 className="text-2xl font-bold">
        ☕ CoffeeHub
      </h2>

      {/* Navigation Links */}
      <div className="flex flex-wrap justify-center items-center gap-4">
        <Link to="/">Home</Link>

        <Link to="/menu">Menu</Link>

        <Link to="/about">About</Link>

        {user?.role === "admin" && (
          <Link to="/admin">Admin</Link>
        )}

        <Link to="/cart">
          🛒 Cart ({cartItems.length})
        </Link>

        {/* Welcome Message */}
        {user && (
          <span className="text-sm">
            Welcome, {user.role}
          </span>
        )}

        {/* Login / Logout */}
        {user ? (
          <button
            onClick={logout}
            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;