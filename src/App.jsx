import { React, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Shirt from "./pages/Shirt.jsx";
import Food from "./pages/Food.jsx";
import Electronics from "./pages/Electronics.jsx";
import Home from "./pages/Home.jsx";
import ProductView from "./pages/ProductView.jsx";
import Header from "./components/Header.jsx";
import "./index.css";

function App() {
  return (
    <>
      <Header />
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shirt" element={<Shirt />} />
          <Route path="/food" element={<Food />} />
          <Route path="/electronics" element={<Electronics />} />
          <Route path="/product/:id/:category" element={<ProductView />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
