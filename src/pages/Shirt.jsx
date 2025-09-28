import { React } from "react";
import FoodList from "../components/FoodList";
import cloth from "../assets/data/shirt.jsx";
import FoodCard from "../components/FoodCard";

const Shirt = () => {
  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {cloth.map((item) => (
        <FoodCard key={item.id} food={item} cat="shirt" />
      ))}
    </div>
  );
};

export default Shirt;
