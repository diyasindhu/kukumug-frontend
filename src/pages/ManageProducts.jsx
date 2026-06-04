import { useState } from "react";

function ManageProducts() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Espresso",
      price: 149,
    },
    {
      id: 2,
      name: "Latte",
      price: 199,
    },
  ]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const addProduct = () => {
    if (!name || !price) return;

    const newProduct = {
      id: Date.now(),
      name,
      price,
    };

    setProducts([...products, newProduct]);

    setName("");
    setPrice("");
  };

  const deleteProduct = (id) => {
    setProducts(
      products.filter(
        (product) => product.id !== id
      )
    );
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        Manage Products
      </h1>

      <div className="flex gap-4 mb-8">
        <input
          placeholder="Coffee Name"
          className="border p-2"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          placeholder="Price"
          className="border p-2"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
        />

        <button
          onClick={addProduct}
          className="bg-green-600 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      <table className="w-full border">
        <thead>
          <tr>
            <th className="border p-2">
              Name
            </th>

            <th className="border p-2">
              Price
            </th>

            <th className="border p-2">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="border p-2">
                {product.name}
              </td>

              <td className="border p-2">
                ₹{product.price}
              </td>

              <td className="border p-2">
                <button
                  onClick={() =>
                    deleteProduct(product.id)
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManageProducts;