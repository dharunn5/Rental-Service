import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaArrowLeft } from 'react-icons/fa';

const HouseDetails = () => {
    const { id } = useParams(); // Get the house ID from the URL
    const navigate = useNavigate(); // For navigation
    const [house, setHouse] = useState(null);

    useEffect(() => {
        // Fetch the house details by ID
        axios.get(`http://localhost:5000/api/houses/${id}`)
            .then((response) => setHouse(response.data))
            .catch((error) => console.error('Error fetching house details:', error));
    }, [id]);

    if (!house) {
        return <p>Loading house details...</p>;
    }

    return (
        <div className="container mt-4">
            {/* Back Arrow */}
            <button 
                className="btn btn-outline-secondary mb-4 d-flex align-items-center"
                onClick={() => navigate('/admin-dashboard')}
            >
                <FaArrowLeft className="me-2" /> Back
            </button>

            {/* House Details */}
            <h2 className="mb-4">{house.name}</h2>
            <div className="row">
                <div className="col-md-6">
                    <img 
                        src={house.image} 
                        alt={house.name} 
                        className="img-fluid rounded mb-4"
                    />
                </div>
                <div className="col-md-6">
                    <h4>Price: {house.price}</h4>
                    <h5>Location: {house.location}</h5>
                    <p><strong>Description:</strong> {house.description}</p>
                    <p><strong>Contact:</strong> {house.contact}</p>
                </div>
            </div>

            {/* Interior Images */}
            <h5>Interior Images</h5>
            <div className="row">
                {house.interiorImages && house.interiorImages.length > 0 ? (
                    house.interiorImages.map((image, index) => (
                        <div key={index} className="col-md-4 mb-3">
                            <img 
                                src={image} 
                                alt={`Interior ${index + 1}`} 
                                className="img-fluid rounded"
                                style={{ width: '100%', height: '200px', objectFit: 'cover' }} // Ensures uniform size
                            />
                        </div>
                    ))
                ) : (
                    <p>No interior images available</p>
                )}
            </div>
        </div>
    );
};

export default HouseDetails;
