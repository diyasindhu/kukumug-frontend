import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CoffeeCard({ name, price, coffee }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="w-64 rounded-xl shadow-lg p-5 hover:scale-105 transition-all duration-300">
      <img
        src={coffee.image}
        alt={coffee.name}
        className="h-40 w-full object-cover rounded-lg"
      />

      <h3 className="text-xl font-bold mt-4">
        {name}
      </h3>

      <p className="mt-2 text-gray-600">
        ₹{price}
      </p>

      <button
        onClick={() => addToCart(coffee)}
        className="mt-4 bg-amber-700 text-white px-4 py-2 rounded-lg"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default CoffeeCard;