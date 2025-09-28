import React from "react";
import foodData from "../assets/data/data.jsx"; // Adjust path to your dummy data
import FoodCard from "./FoodCard"; // Adjust path if needed

const FoodList = () => {
  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {foodData.map((item) => (
        <FoodCard key={item.id} food={item} cat="food" />
      ))}
    </div>
  );
};

export default FoodList;
