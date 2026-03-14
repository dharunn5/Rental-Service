import React from "react";
import "./Home.css"; // Optional for custom styles
import house from './house.jpg'
import Footer from '../Footer/Footer';// Import your Footer
import { useNavigate } from 'react-router-dom';


const Home = () => {
    const navigate = useNavigate();
    const handleClick = () => {
        if (!localStorage.getItem('token'))
            navigate('/login');
        else
            navigate('/houses');
    }
    return (
        <div>
            <div className="container py-5" id="home">
                <div className="row align-items-center">
                    {/* Left Side: Image */}


                    {/* Right Side: Content */}
                    <div className="col-md-6">
                        <h1 className="display-4 fw-bold">Find Your Perfect Home</h1>
                        <p className="lead mt-3">
                            Discover the best rental properties with ease. Whether you're looking for a cozy apartment or a spacious house, we have you covered.
                        </p>
                        <ul className="list-unstyled">
                            <li><i className="bi bi-check-circle text-success"></i> Affordable Listings</li>
                            <li><i className="bi bi-check-circle text-success"></i> Trusted Owners</li>
                            <li><i className="bi bi-check-circle text-success"></i> Easy Booking</li>
                        </ul>
                        <button className="btn btn-primary btn-lg mt-4" onClick={handleClick}>Explore Listings</button>
                    </div>
                    <div className="col-md-6">
                        <img
                            src={house}
                            alt="Home Rental"
                            className="img-fluid rounded"
                        />
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Home;
