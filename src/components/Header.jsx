import React, { useState, useEffect } from "react";
import { IoSearchOutline, IoCartOutline, IoMenu } from "react-icons/io5";
import "../App.css";
import { useStateValue } from "../StateProvider";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Header() {
  const [{ basket, isSidebarOpen }, dispatch] = useStateValue();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDarkMode(true);
      document.body.classList.add("dark-mode");
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.body.classList.toggle("dark-mode", newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  const toggleSidebar = () => {
    dispatch({
      type: "SET_SIDEBAR_OPEN",
      isSidebarOpen: !isSidebarOpen,
    });

    document.body.classList.toggle("no-scroll", !isSidebarOpen);
  };

  const handleSearch = () => {
    dispatch({
      type: "SET_SEARCH_TERM",
      searchTerm: searchInput,
    });
  };

  return (
    <div className="Header">
      <div className="logo">
        <Link to="/">
          <img src={logo} alt="logo" />
        </Link>
      </div>

      <div className="delivery-location">
        <p>Deliver to Lephalale</p>
        <p>Update the location</p>
      </div>

      <div className="searchBar">
        <button id="departmentBtn">All Department</button>
        <input
          type="text"
          id="searchInput"
          placeholder="Search"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />

        <button id="searchBtn" onClick={handleSearch}>
          <IoSearchOutline />
        </button>
      </div>

      <div className="sign-in">
        <a href="#">
          <p>hello, Sign in</p>
          <p>Account & Lists</p>
        </a>
      </div>

      <div className="returns-oders">
        <a href="#">
          <p>Returns</p>
          <p>& Orders</p>
        </a>
      </div>

      <div className="cart">
        <Link to="/checkout">
          <IoCartOutline size={24} />
          <span className="cart-count">{basket?.length}</span>
        </Link>
      </div>

      <div className="theme-toggle">
        <button onClick={toggleDarkMode}>
          {isDarkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </div>
  );
}
