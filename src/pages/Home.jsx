import React, { useState, useEffect } from "react";

const Home = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = time.getHours();
    if (hour < 12) return "Good Morning ☀️";
    if (hour < 18) return "Good Afternoon 🌤️";
    return "Good Evening 🌙";
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
      <div className="bg-black bg-opacity-40 p-8 rounded-xl shadow-xl text-center max-w-lg w-full animate-fadeIn">
        <h1 className="text-4xl font-bold mb-2 animate-slideIn">
          {getGreeting()}
        </h1>
        <p className="text-lg mb-1">{time.toLocaleTimeString()}</p>
        <p className="text-sm mb-6 text-gray-300">Welcome to your dashboard</p>
        <button className="px-6 py-2 rounded-full border border-white hover:bg-white hover:text-purple-600 transition-transform transform hover:scale-105">
          Explore Now
        </button>
      </div>
    </div>
  );
};

export default Home;
