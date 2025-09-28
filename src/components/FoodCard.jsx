import React from "react";
import { Link } from "react-router-dom";

const FoodCard = ({ food, cat }) => {
  return (
    <Link to={`/product/${food.id}/${cat}`} key={food.id}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
        <img
          className="w-full h-48 object-cover"
          src={food.image}
          alt={food.name}
        />
        <div className="p-4">
          <h3 className="text-xl font-semibold">{food.name}</h3>
          <p className="text-gray-600 mt-1 text-sm">{food.description}</p>
          <div className="mt-4 flex justify-between items-center">
            <span className="text-green-600 font-bold">${food.price}</span>
            <div className="text-yellow-500 text-sm">
              ⭐ {food.rating.rate} ({food.rating.count})
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default FoodCard;
