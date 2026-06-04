import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
function Cart() {
    const { cartItems, removeFromCart } = useContext(CartContext);

    const totalPrice = cartItems.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );

    if (cartItems.length === 0) {
        return (
            <div className="p-10 text-center">
                <h1 className="text-4xl font-bold mb-4">
                    Your Cart is Empty ☕
                </h1>

                <p className="text-gray-600">
                    Add some delicious coffee from the menu.
                </p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-10">
            <h1 className="text-4xl font-bold mb-8">
                Shopping Cart
            </h1>

            <div className="space-y-4">
                {cartItems.map((item, index) => (
                    <div
                        key={index}
                        className="flex justify-between items-center border p-4 rounded-lg shadow"
                    >
                        <div>
                            <h3 className="text-xl font-semibold">
                                {item.name}
                            </h3>

                            <div>
                                <p className="text-gray-600">
                                    ₹{item.price}
                                </p>

                                <p className="text-sm">
                                    Quantity: {item.quantity}
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => removeFromCart(item.id)}
                            className="bg-red-500 text-white px-4 py-2 rounded"
                        >
                            Remove
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-8 border-t pt-6">
                <h2 className="text-2xl font-bold">
                    Total: ₹{totalPrice}
                </h2>

                <Link
                    to="/checkout"
                    className="inline-block mt-4 bg-amber-700 text-white px-6 py-3 rounded-lg"
                >
                    Proceed to Checkout
                </Link>
            </div>
        </div>
    );
}

export default Cart;