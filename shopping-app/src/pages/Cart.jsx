import { Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeItem,
    totalPrice,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-6xl mx-auto py-20 text-center">
        <h1 className="text-4xl font-bold mb-5">🛒 Cart is Empty</h1>
        <p className="text-gray-500">
          Add some products to your cart.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-5">

      <h1 className="text-4xl font-bold mb-10">
        Shopping Cart
      </h1>

      <div className="space-y-6">

        {cart.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow rounded-xl p-5 flex items-center justify-between"
          >

            <div className="flex items-center gap-5">

              <img
                src={item.image}
                alt={item.name}
                className="w-28 h-28 object-cover rounded-lg"
              />

              <div>
                <h2 className="text-xl font-semibold">
                  {item.name}
                </h2>

                <p className="text-gray-500">
                  ₹ {item.price}
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3">

              <button
                onClick={() => decreaseQty(item.id)}
                className="bg-gray-200 w-8 h-8 rounded"
              >
                -
              </button>

              <span className="font-bold">
                {item.qty}
              </span>

              <button
                onClick={() => increaseQty(item.id)}
                className="bg-gray-200 w-8 h-8 rounded"
              >
                +
              </button>

            </div>

            <h2 className="font-bold text-xl">
              ₹ {item.price * item.qty}
            </h2>

            <button
              onClick={() => removeItem(item.id)}
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 />
            </button>

          </div>
        ))}

      </div>

      <div className="mt-10 bg-white shadow rounded-xl p-6 flex justify-between items-center">

        <h2 className="text-3xl font-bold">
          Total
        </h2>

        <h2 className="text-3xl text-blue-600 font-bold">
          ₹ {totalPrice}
        </h2>

      </div>

    </div>
  );
}

export default Cart;