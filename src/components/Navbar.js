import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logoutUser, isLoggedIn } from "../utils/auth";

function Navbar() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  // 🔥 Search click event
  const handleSearch = () => {
    if (search.trim() !== "") {
      navigate(`/shop?search=${search}`);
      setSearch("");
    }
  };

  return (
    <nav className="navbar navbar-dark bg-dark p-3">
      <div className="container d-flex align-items-center justify-content-between">
        {/* Left side logo */}
        <Link className="navbar-brand" to="/">
          ProductZaar
        </Link>

        {/* 🔥 Center Search Bar */}
        <div className="d-flex w-50">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-warning" onClick={handleSearch}>
            Search
          </button>
        </div>

        {/* Right side buttons */}
        <div>
          <Link className="btn btn-outline-light me-2" to="/shop">
            Shop
          </Link>
          <Link className="btn btn-outline-light me-2" to="/cart">
            Cart
          </Link>

          {isLoggedIn() ? (
            <>
              <Link className="btn btn-outline-info me-2" to="/profile">
                Profile
              </Link>
              <button className="btn btn-danger" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-light me-2" to="/login">
                Login
              </Link>
              <Link className="btn btn-warning" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
