import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaTrash, FaEdit, FaPlus } from 'react-icons/fa';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [houses, setHouses] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:5000/api/houses')
            .then((response) => setHouses(response.data))
            .catch((error) => console.error('Error fetching houses:', error));
    }, []);

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this house?')) {
            axios.delete(`http://localhost:5000/api/houses/${id}`)
                .then(() => {
                    alert('House deleted');
                    setHouses(houses.filter(house => house._id !== id));
                })
                .catch((error) => console.error('Error deleting house:', error));
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Admin Dashboard</h2>

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>House Listings</h3>
                <Link to="/add-house" className="btn btn-success d-flex align-items-center">
                    <FaPlus className="me-2" /> Add New House
                </Link>
            </div>

            {houses.length === 0 ? (
                <div className="text-center mt-5">
                    <h4>No houses available</h4>
                    <p>Use the "Add New House" button above to add a house listing.</p>
                </div>
            ) : (
                <div className="row g-4">
                    {houses.map(house => (
                        <div 
                            key={house._id} 
                            className="col-md-4"
                            onClick={() => navigate(`/house-details/${house._id}`)} 
                            style={{ cursor: 'pointer' }}
                        >
                            <div className="card shadow-sm border-0">
                                <img src={house.image} alt={house.name} className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} />
                                <div className="card-body">
                                    <h5 className="card-title">{house.name}</h5>
                                    <p className="card-text"><strong>Price:</strong> {house.price}</p>
                                    <p className="card-text"><strong>Location:</strong> {house.location}</p>
                                    <div className="d-flex justify-content-between">
                                        <button 
                                            onClick={(e) => {
                                                e.stopPropagation(); // Prevent card click
                                                handleDelete(house._id);
                                            }} 
                                            className="btn btn-danger d-flex align-items-center"
                                        >
                                            <FaTrash className="me-2" /> Delete
                                        </button>
                                        <Link 
                                            to={`/edit-house/${house._id}`} 
                                            className="btn btn-primary d-flex align-items-center"
                                            onClick={(e) => e.stopPropagation()} // Prevent card click
                                        >
                                            <FaEdit className="me-2" /> Edit
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;