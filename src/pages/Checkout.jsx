import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cartItems } = useContext(CartContext);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="max-w-3xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-8">
        Checkout
      </h1>

      <div className="shadow p-6 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">
          Order Summary
        </h2>

        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex justify-between mb-2"
          >
            <span>
              {item.name} x {item.quantity}
            </span>

            <span>
              ₹{item.price * item.quantity}
            </span>
          </div>
        ))}

        <hr className="my-4" />

        <h3 className="text-2xl font-bold">
          Total: ₹{total}
        </h3>

        <button className="mt-6 bg-green-600 text-white px-6 py-3 rounded">
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Checkout;