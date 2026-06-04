function Register() {
  return (
    <div className="flex justify-center p-10">
      <form className="w-full max-w-md border p-8 rounded-lg shadow">
        <h1 className="text-3xl font-bold mb-6">
          Register
        </h1>

        <input
          placeholder="Name"
          className="w-full border p-2 mb-4"
        />

        <input
          placeholder="Email"
          className="w-full border p-2 mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4"
        />

        <button className="w-full bg-amber-700 text-white p-2 rounded">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;