import { useState } from "react";
import coffees from "../data/coffees";
import CoffeeCard from "../components/CoffeeCard";

function Menu() {
    const [searchTerm, setSearchTerm] = useState("");
    const filteredCoffees = coffees.filter((coffee) =>
        coffee.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <div className="py-10">
            <h1 className="text-4xl font-bold text-center mb-8">
                Our Menu
            </h1>

            <div className="flex justify-center mb-8">
                <input
                    type="text"
                    placeholder="Search coffee..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border p-2 rounded w-80"
                />
            </div>

            <div className="flex flex-wrap justify-center gap-8">
                {filteredCoffees.map((coffee) => (
                    <CoffeeCard
                        key={coffee.id}
                        name={coffee.name}
                        price={coffee.price}
                        coffee={coffee}
                    />
                ))}
            </div>
        </div>
    );
}

export default Menu;