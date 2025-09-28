import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import electronicsData from "../assets/data/electronics.jsx";
import clothData from "../assets/data/shirt.jsx";
import foodData from "../assets/data/data.jsx";

const ProductDetailCard = () => {
  const { id, category } = useParams();
  console.log(id, category);

  if (category === "electronics") {
    var product = electronicsData.find((item) => item.id === parseInt(id));
  } else if (category === "shirt") {
    var product = clothData.find((item) => item.id === parseInt(id));
  } else if (category === "food") {
    var product = foodData.find((item) => item.id === parseInt(id));
  }
  //

  const navigate = useNavigate(); // ← for going back

  return (
    <>
      <button
        onClick={() => navigate(-1)}
        className="mb-4 mt-5 px-4 py-2 border border-gray-400 text-gray-800 rounded bg-gray-100 hover:bg-amber-400 transition flex items-center gap-1"
      >
        <span>←</span> <span>Back</span>
      </button>

      <div className="max-w-4xl mx-auto mt-10 bg-white rounded-xl shadow-md overflow-hidden md:flex">
        {/* Product Image */}

        <div className="md:w-1/2">
          <img
            className="h-full w-full object-cover"
            src={product.image}
            alt={product.name}
          />
        </div>

        {/* Product Details */}
        <div className="p-8 md:w-1/2 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {product.name}
            </h2>
            <p className="text-gray-600 text-sm mb-4">{product.description}</p>

            <div className="flex items-center text-yellow-500 text-sm mb-4">
              <span>⭐ {product.rating.rate}</span>
              <span className="text-gray-500 ml-2">
                ({product.rating.count} reviews)
              </span>
            </div>

            <div className="text-2xl font-semibold text-green-600 mb-4">
              ${product.price}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 mt-4">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded transition">
              Add to Cart
            </button>
            <button className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded transition">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetailCard;
