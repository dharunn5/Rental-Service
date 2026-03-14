import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

const AddHouse = () => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');
    const [contact, setContact] = useState('');
    const [numInteriorImages, setNumInteriorImages] = useState(0);
    const [interiorImages, setInteriorImages] = useState([]);
    
    const navigate = useNavigate();

    // Handle interior image URL inputs dynamically
    const handleInteriorImageChange = (index, value) => {
        const updatedImages = [...interiorImages];
        updatedImages[index] = value;
        setInteriorImages(updatedImages);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const houseData = {
            name,
            price,
            location,
            description,
            image,
            contact,
            interiorImages
        };

        try {
            await axios.post('http://localhost:5000/api/houses', houseData);
            alert('House added successfully');
            navigate('/admin-dashboard');
        } catch (error) {
            alert('Error adding house');
        }
    };

    return (
        <div className="container mt-5">
            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="btn btn-secondary mb-4"
            >
                <FaArrowLeft /> Back
            </button>

            {/* Form */}
            <div className="card">
                <div className="card-body">
                    <h2 className="card-title mb-4">Add New House</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">House Name</label>
                            <input
                                type="text"
                                className="form-control"
                                id="name"
                                placeholder="Enter house name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="price" className="form-label">Price</label>
                            <input
                                type="number"
                                className="form-control"
                                id="price"
                                placeholder="Enter price"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="location" className="form-label">Location</label>
                            <input
                                type="text"
                                className="form-control"
                                id="location"
                                placeholder="Enter location"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="description" className="form-label">Description</label>
                            <textarea
                                className="form-control"
                                id="description"
                                placeholder="Enter house description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="image" className="form-label">Main Image URL</label>
                            <input
                                type="text"
                                className="form-control"
                                id="image"
                                placeholder="Enter main image URL"
                                value={image}
                                onChange={(e) => setImage(e.target.value)}
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="contact" className="form-label">Contact Details</label>
                            <input
                                type="text"
                                className="form-control"
                                id="contact"
                                placeholder="Enter contact details"
                                value={contact}
                                onChange={(e) => setContact(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="numInteriorImages" className="form-label">Number of Interior Images</label>
                            <input
                                type="number"
                                className="form-control"
                                id="numInteriorImages"
                                placeholder="Enter number of interior images"
                                value={numInteriorImages}
                                onChange={(e) => {
                                    const num = parseInt(e.target.value, 10) || 0;
                                    setNumInteriorImages(num);
                                    setInteriorImages(new Array(num).fill(''));
                                }}
                                min="0"
                                required
                            />
                        </div>
                        {Array.from({ length: numInteriorImages }).map((_, index) => (
                            <div className="mb-3" key={index}>
                                <label htmlFor={`interiorImage${index}`} className="form-label">
                                    Interior Image {index + 1} URL
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id={`interiorImage${index}`}
                                    placeholder={`Enter URL for interior image ${index + 1}`}
                                    value={interiorImages[index]}
                                    onChange={(e) => handleInteriorImageChange(index, e.target.value)}
                                    required
                                />
                            </div>
                        ))}
                        <button type="submit" className="btn btn-primary">Add House</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddHouse;
