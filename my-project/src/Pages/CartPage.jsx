import React from "react";
import { useCart } from "../context/CartContext";
import { Trash2 } from "lucide-react";

const CartPage = () => {
  const {
    cart,
    removeFromCart,
    getTotalPrice,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">🧾 Your Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center text-gray-500 text-lg">
          Your cart is empty.
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white p-4 shadow-md rounded-xl hover:shadow-lg transition"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="text-gray-600">
                      ₹{item.price} x {item.quantity}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center mt-2">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="px-3 py-1 bg-gray-200 text-lg font-semibold rounded-l hover:bg-gray-300"
                      >
                        –
                      </button>
                      <span className="px-4 py-1 border-t border-b text-lg">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="px-3 py-1 bg-gray-200 text-lg font-semibold rounded-r hover:bg-gray-300"
                      >
                        +
                      </button>
                    </div>

                    <p className="text-gray-800 font-semibold mt-2">
                      Subtotal: ₹{item.price * item.quantity}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700 transition"
                  title="Remove from cart"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 text-right">
            <h2 className="text-2xl font-bold text-gray-800">
              Total: ₹{getTotalPrice()}
            </h2>
            <button className="mt-4 px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
