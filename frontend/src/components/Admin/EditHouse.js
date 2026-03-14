import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

const EditHouse = () => {
    const { id } = useParams(); // Access the `id` parameter from the route
    const [house, setHouse] = useState({
        name: '',
        price: '',
        location: '',
        description: '',
        image: '',
        contactImage: '',
        interiorImage: ''
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate(); // For navigation

    useEffect(() => {
        // Fetch house details from backend by ID
        axios
            .get(`http://localhost:5000/api/houses/${id}`)
            .then((response) => {
                setHouse(response.data);
                setLoading(false);
            })
            .catch((err) => {
                setError('Error fetching house details');
                setLoading(false);
            });
    }, [id]);

    const handleChange = (e) => {
        setHouse({ ...house, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Update house details in the backend
        axios
            .put(`http://localhost:5000/api/houses/${id}`, house)
            .then(() => {
                alert('House updated successfully');
                navigate('/admin-dashboard'); // Redirect after updating
            })
            .catch(() => alert('Error updating house'));
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="container mt-5">
            {/* Back Button */}
            <button
                onClick={() => navigate('/admin-dashboard')}
                className="btn btn-secondary mb-4"
            >
                <FaArrowLeft /> Back to Dashboard
            </button>

            {/* Edit Form */}
            <div className="card">
                <div className="card-body">
                    <h2 className="card-title mb-4">Edit House</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">House Name</label>
                            <input
                                type="text"
                                className="form-control"
                                name="name"
                                value={house.name || ''}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="price" className="form-label">Price</label>
                            <input
                                type="number"
                                className="form-control"
                                name="price"
                                value={house.price || ''}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="location" className="form-label">Location</label>
                            <input
                                type="text"
                                className="form-control"
                                name="location"
                                value={house.location || ''}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="description" className="form-label">Description</label>
                            <textarea
                                className="form-control"
                                name="description"
                                value={house.description || ''}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="image" className="form-label">Image URL</label>
                            <input
                                type="text"
                                className="form-control"
                                name="image"
                                value={house.image || ''}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Contact Image URL */}
                        <div className="mb-3">
                            <label htmlFor="contactImage" className="form-label">Contact Image URL</label>
                            <input
                                type="text"
                                className="form-control"
                                name="contactImage"
                                value={house.contactImage || ''}
                                onChange={handleChange}
                            />
                        </div>

                        {/* Interior Image URL */}
                        <div className="mb-3">
                            <label htmlFor="interiorImage" className="form-label">Interior Image URL</label>
                            <input
                                type="text"
                                className="form-control"
                                name="interiorImage"
                                value={house.interiorImage || ''}
                                onChange={handleChange}
                            />
                        </div>

                        <button type="submit" className="btn btn-primary">Update House</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditHouse;
