import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <section className="text-center py-24 bg-amber-50">
        <h1 className="text-6xl font-bold mb-6">
          Premium Coffee Experience
        </h1>

        <p className="text-xl text-gray-600 mb-8">
          Freshly brewed coffee crafted with passion.
        </p>

        <Link
          to="/menu"
          className="bg-amber-700 text-white px-8 py-3 rounded-lg"
        >
          Explore Menu
        </Link>
      </section>

      <section className="py-16 text-center">
        <h2 className="text-4xl font-bold mb-10">
          Why Choose CoffeeHub?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 px-10">
          <div className="shadow-lg p-6 rounded-lg">
            <h3 className="text-2xl font-semibold mb-3">
              Premium Beans
            </h3>

            <p>
              Sourced from the world's finest coffee farms.
            </p>
          </div>

          <div className="shadow-lg p-6 rounded-lg">
            <h3 className="text-2xl font-semibold mb-3">
              Fast Delivery
            </h3>

            <p>
              Fresh coffee delivered to your doorstep.
            </p>
          </div>

          <div className="shadow-lg p-6 rounded-lg">
            <h3 className="text-2xl font-semibold mb-3">
              Quality Guarantee
            </h3>

            <p>
              Every cup crafted with consistency and care.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;