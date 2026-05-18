import React, { useState } from "react";
import { IoMenu } from "react-icons/io5";
import "../App.css";
import Sidebar from "./Sidebar";
import accessories from "../assets/accesories.jpg";

export default function Hero() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="hero-header">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="hamburger-btn"
        >
          <IoMenu size={24} />
        </button>

        <h6>
          <a>Customer services</a>
        </h6>
        <h6>
          <a>Todays deals</a>
        </h6>
        <h6>
          <a>Best sellers</a>
        </h6>
        <h6>
          <a>Gift ideas</a>
        </h6>

        <div className="specials">
          <h2>15% OFF ON EVERYDAY ESSENTIALS</h2>
        </div>
      </div>

      <div className="burner">
        <h1>ACCESORIES AND PHONES</h1>
        <img src={accessories} alt="burner" />
      </div>
    </div>
  );
}
