import { NavLink } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">

        <h1 className="text-2xl font-bold text-blue-600">
          ShopEasy
        </h1>

        <ul className="flex gap-8 font-medium">
          <li>
            <NavLink to="/" className="hover:text-blue-600">
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/products" className="hover:text-blue-600">
              Products
            </NavLink>
          </li>

          <li>
            <NavLink to="/cart" className="flex items-center gap-2 hover:text-blue-600">
              <ShoppingCart size={20} />
              Cart
            </NavLink>
          </li>

          <li>
            <NavLink to="/login" className="hover:text-blue-600">
              Login
            </NavLink>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;