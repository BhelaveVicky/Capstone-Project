import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cart } = useCart();

  // Total quantity of all products
  const totalItems = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-blue-600"
        >
          ShopEasy
        </Link>

        {/* Menu */}
        <div className="flex items-center gap-10 text-lg font-medium">

          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>

          <Link to="/products" className="hover:text-blue-600">
            Products
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex items-center gap-2 hover:text-blue-600"
          >
            <ShoppingCart size={24} />
            Cart

            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <Link to="/login" className="hover:text-blue-600">
            Login
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;