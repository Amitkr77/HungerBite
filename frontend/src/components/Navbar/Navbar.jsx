import React, { useContext, useEffect, useState, useMemo } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../Context/StoreContext";
import axios from "axios";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const [userName, setUserName] = useState(null); // State to store user name
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    setToken("");
    navigate("/");
  };

  // Fetch user data only when user is logged in
  useEffect(() => {
    const fetchUser = async () => {
      const userId = localStorage.getItem("userId");
      if (userId) {
        try {
          const { data } = await axios.get(
            `http://localhost:4000/api/user/${userId}`
          );
          setUserName(data.user);
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      }
    };
    fetchUser();
  }, []);

  // Memoize the current active menu to avoid unnecessary re-renders
  const activeMenuClass = (menuName) => (menu === menuName ? "active" : "");

  // Rendering the profile dropdown only if the user is logged in
  const renderProfileDropdown = () => (
    <div className="navbar-profile">
      <div className="user">
        <h1 onClick={() => {}} className="user-name">
          {userName?.name || "User"}
        </h1>
        <img src={assets.profile_icon} alt="Profile" />
      </div>
      <ul className="navbar-profile-dropdown">
        <li onClick={() => navigate("/myorders")}>
          <img src={assets.bag_icon} alt="Orders" />
          <p>Orders</p>
        </li>
        <hr />
        <li onClick={logout}>
          <img src={assets.logout_icon} alt="Logout" />
          <p>Logout</p>
        </li>
      </ul>
    </div>
  );

  return (
    <div className="navbar">
      <Link to="/">
        <img className="logo" src={assets.logo} alt="Logo" />
      </Link>
      <ul className="navbar-menu">
        <Link
          to="/"
          onClick={() => setMenu("home")}
          className={activeMenuClass("home")}
        >
          Home
        </Link>
        <a
          href="#explore-menu"
          onClick={() => setMenu("menu")}
          className={activeMenuClass("menu")}
        >
          Menu
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("contact")}
          className={activeMenuClass("contact")}
        >
          Contact Us
        </a>
      </ul>
      <div className="navbar-right">
        <Link to="/cart" className="navbar-search-icon">
          <img src={assets.basket_icon} alt="Cart" />
          <div className={getTotalCartAmount() > 0 ? "dot" : ""}></div>
        </Link>
        {!token ? (
          <button onClick={() => setShowLogin(true)}>Sign In</button>
        ) : (
          renderProfileDropdown() 
        )}
      </div>
    </div>
  );
};

export default Navbar;
