import CoffeeCard from "./CoffeeCard";
import coffees from "../data/coffees";

function FeaturedCoffees() {
  return (
    <section className="py-16">
      <h2 className="text-4xl font-bold text-center mb-10">
        Featured Coffees
      </h2>

      <div className="flex justify-center gap-8 flex-wrap">
        // map through the coffees array and render a CoffeeCard for each coffee matlab taki coffees array ke har item ke liye ek CoffeeCard component render ho jaye, aur usme coffee ka name aur price pass ho jaye as props and hame har coffee ke liye yaha manually ek CoffeeCard component create karne ki zarurat na pade and DB se data dynamically fetch karke uske basis pe cards render kar sake without hardcoding each card
        {coffees.map((coffee) => (
          <CoffeeCard
            key={coffee.id}
            name={coffee.name}
            price={coffee.price}
          />
        ))}
      </div>
    </section>
  );
}

export default FeaturedCoffees;