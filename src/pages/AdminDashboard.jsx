import { Link } from "react-router-dom";
function AdminDashboard() {
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="shadow p-6 rounded-lg">
          <h2 className="text-xl font-semibold">
            Total Products
          </h2>
          <p className="text-3xl mt-2">12</p>
        </div>

        <div className="shadow p-6 rounded-lg">
          <h2 className="text-xl font-semibold">
            Orders
          </h2>
          <p className="text-3xl mt-2">48</p>
        </div>

        <div className="shadow p-6 rounded-lg">
          <h2 className="text-xl font-semibold">
            Revenue
          </h2>
          <p className="text-3xl mt-2">
            ₹12,500
          </p>
        </div>
      </div>
      <div className="mt-8 flex gap-4">
        <Link
          to="/manage-products"
          className="bg-amber-700 text-white px-4 py-2 rounded"
        >
          Manage Products
        </Link>

        <Link
          to="/orders"
          className="bg-blue-700 text-white px-4 py-2 rounded"
        >
          Orders
        </Link>
      </div>
    </div>
  );
}

export default AdminDashboard;