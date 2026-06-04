function Hero() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center max-w-3xl px-6">
        <h1 className="text-6xl font-bold">
          Premium Coffee Experience ☕
        </h1>

        <p className="mt-6 text-xl text-gray-600">
          Handcrafted coffee made from the world's finest beans.
          Freshly brewed every day for coffee lovers.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <button className="bg-amber-700 text-white px-6 py-3 rounded-lg">
            Explore Menu
          </button>

          <button className="border border-amber-700 px-6 py-3 rounded-lg">
            Order Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;