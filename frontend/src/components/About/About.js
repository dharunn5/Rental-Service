import React from "react";
import rent from './rent.jpg'

const About = () => {
    return (
        <div className="container py-5" id="about">
            <div className="text-center mb-5">
                <h1 className="display-4 fw-bold">About Us</h1>
                <p className="lead">Who we are and what we stand for.</p>
            </div>
            <div className="row align-items-center">
                {/* Left Side: Image */}
                <div className="col-md-6 mb-4 mb-md-0">
                    <img
                        src={rent}
                        alt="About Us"
                        className="img-fluid rounded"
                    />
                </div>

                {/* Right Side: Content */}
                <div className="col-md-6">
                    <h2>Our Mission</h2>
                    <p>
                        At HouseRental, our mission is to make finding and renting your dream home
                        a seamless and enjoyable experience. We are committed to providing you with
                        a platform that connects renters with trusted property owners.
                    </p>
                    <h3 className="mt-4">Core Values</h3>
                    <ul className="list-unstyled">
                        <li><i className="bi bi-check-circle text-primary"></i> Integrity and Trust</li>
                        <li><i className="bi bi-check-circle text-primary"></i> Customer-Centric Approach</li>
                        <li><i className="bi bi-check-circle text-primary"></i> Innovation and Excellence</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default About;
