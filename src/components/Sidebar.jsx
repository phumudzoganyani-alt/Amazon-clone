import React from "react";
import { IoClose, IoPersonCircle } from "react-icons/io5";
import "../App.css";

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
     
      <div
        className={`sidebar-backdrop ${isOpen ? "active" : ""}`}
        onClick={onClose}
      ></div>

      
      <div className={`sidebar-container ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <IoPersonCircle size={32} />
          <h3>Hello, sign in</h3>
          <button className="sidebar-close" onClick={onClose}>
            <IoClose size={32} />
          </button>
        </div>

        <div className="sidebar-content">
          <div className="sidebar-section">
            <h4>Trending</h4>
            <ul>
              <li>Best Sellers</li>
              <li>New Releases</li>
              <li>Movers & Shakers</li>
            </ul>
          </div>
          <hr />
          <div className="sidebar-section">
            <h4>Digital Content & Devices</h4>
            <ul>
              <li>Phones</li>
              <li>TV</li>
              <li>E-readers & Books</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
