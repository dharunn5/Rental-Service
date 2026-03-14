import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import house from './house.jpg'; // Ensure the image path is correct

const Navbar = () => {
    const navigate = useNavigate();

    // State for login status, derived from localStorage
    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        return Boolean(localStorage.getItem("token")); // Initial login state
    });

    // Handle Logout
    const handleLogout = () => {
        localStorage.removeItem("token"); // Remove token from localStorage
        setIsLoggedIn(false); // Update state to reflect logout
        navigate("/"); // Redirect to login page
    };

    // Sync login state with localStorage changes for multi-tab scenarios
    useEffect(() => {
        const syncLoginState = () => {
            setIsLoggedIn(Boolean(localStorage.getItem("token"))); // Update state
        };

        // Add event listener for localStorage changes
        window.addEventListener("storage", syncLoginState);

        // Clean up the event listener on component unmount
        return () => {
            window.removeEventListener("storage", syncLoginState);
        };
    }, []);

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <img 
                        src={house} 
                        alt="Home Rental Logo" 
                        className="img-fluid rounded" 
                        style={{ width: "40px", height: "40px", marginRight: "10px" }}
                    />
                    <span style={{ color: "white", fontWeight: "bold" }}>House</span>
                    <span style={{ color: "yellow", fontWeight: "bold" }}>Rental</span>
                </Link>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/" end>
                                Home
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/about">
                                About
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/contact">
                                Contact
                            </NavLink>
                        </li>
                    </ul>
                    {isLoggedIn ? (
                        // Show Logout button if logged in
                        <button 
                            className="btn btn-danger ms-3" 
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    ) : (
                        // Redirect to login if not logged in
                        <Link 
                            to="/login" 
                            className="btn btn-warning ms-3"
                        >
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
