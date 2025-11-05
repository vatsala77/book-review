import React, { useState, useContext } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assests.js";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const Navbar = ({ setShowLogin }) => {
  const { token, setToken, loading } = useContext(StoreContext);
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/");
  };

  if (loading) return null;


  return (
    <div className="navbar">
      <Link to="/">
        <img src={assets.book_logo} alt="Logo" className="logo" />
      </Link>
      <div className="navbar-right">
        {token && (
          <Link to="/add-book" className="add-book-link">
            <img src={assets.add} alt="" />
          </Link>
        )}
        {!token ? <button onClick={() => setShowLogin(true)}>Sign In</button> :
          <div className='navbar-profile'>
            <img src={assets.profile_icon} alt="profile" onClick={() => setDropdownOpen(prev => !prev)} />
            {dropdownOpen && (
              <ul className="navprofile-dropdown">
                <li onClick={() => { logout(); setDropdownOpen(false); }}>
                  <img src={assets.logout_icon} alt="Logout" />
                  <p>Logout</p>
                </li>
              </ul>
            )}
          </div>}
      </div>
    </div>
  );
};

export default Navbar;
