import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [role, setRole] =
    useState("customer");

  const handleSubmit = (e) => {
    e.preventDefault();

    login(email, role);

    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="flex justify-center p-10">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md border p-8 rounded-lg shadow"
      >
        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 mb-4"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <select
          className="w-full border p-2 mb-4"
          value={role}
          onChange={(e) =>
            setRole(e.target.value)
          }
        >
          <option value="customer">
            Customer
          </option>

          <option value="admin">
            Admin
          </option>
        </select>

        <button className="w-full bg-amber-700 text-white p-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;