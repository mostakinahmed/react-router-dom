import React from "react";
import { Link } from "react-router-dom"; // ← Import Link
import electronicsData from "../assets/data/electronics.jsx";

const Electronics = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
        {electronicsData.map((item) => (
          <Link to={`/product/${item.id}/electronics`} key={item.id}>
            <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
              <img
                className="w-full h-48 object-cover"
                src={item.image}
                alt={item.name}
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <p className="text-gray-600 mt-1 text-sm">{item.description}</p>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-green-600 font-bold">
                    ${item.price}
                  </span>
                  <div className="text-yellow-500 text-sm">
                    ⭐ {item.rating.rate} ({item.rating.count})
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Electronics;
