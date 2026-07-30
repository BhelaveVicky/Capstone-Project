import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl duration-300 overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-60 object-cover hover:scale-105 duration-300"
      />

      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">
          {product.name}
        </h2>

        <p className="text-gray-500 text-sm mb-2">
          {product.category}
        </p>

        <div className="flex items-center gap-1 mb-3">
          <Star size={18} fill="gold" color="gold" />
          <span>{product.rating}</span>
        </div>

        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-bold text-blue-600">
            ₹{product.price}
          </h3>

          <button
            onClick={() => addToCart(product)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 duration-300"
          >
            <ShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;