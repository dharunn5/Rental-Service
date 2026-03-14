import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './CustomerHouseList.css';

const CustomerHouseList = () => {
    const [houses, setHouses] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            setDebouncedSearch(searchQuery);
        }, 500); // Debounce time of 500ms

        return () => clearTimeout(delayDebounce);
    }, [searchQuery]);

    useEffect(() => {
        fetchHouses();
    }, [debouncedSearch]);

    const fetchHouses = () => {
        axios
            .get(`http://localhost:5000/api/houses?search=${debouncedSearch}`)
            .then((response) => setHouses(response.data))
            .catch((error) => console.error('Error fetching houses:', error));
    };

    const handleSearchChange = (event) => {
        setSearchQuery(event.target.value);
    };

    const handleSearchClick = () => {
        setDebouncedSearch(searchQuery); // Trigger search manually
    };

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Available Houses</h2>

            {/* Search Bar and Button */}
            <div className="mb-4 d-flex">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search by name, location, or price"
                    value={searchQuery}
                    onChange={handleSearchChange}
                />
                <button
                    className="btn btn-primary ml-2"
                    onClick={handleSearchClick}
                >
                    Search
                </button>
            </div>

            {houses.length === 0 ? (
                <div className="text-center mt-5">
                    <h4>No houses available</h4>
                </div>
            ) : (
                <div className="row g-4">
                    {houses.map((house) => (
                        <div key={house._id} className="col-md-4">
                            <div className="card shadow-sm border-0 hover-card">
                                <img
                                    src={house.image}
                                    alt={house.name}
                                    className="card-img-top"
                                    style={{ height: '200px', objectFit: 'cover' }}
                                />
                                <div className="card-body">
                                    <h5 className="card-title">{house.name}</h5>
                                    <p><strong>Price:</strong> {house.price}</p>
                                    <p><strong>Location:</strong> {house.location}</p>
                                    <Link
                                        to={`/customerhouse-details/${house._id}`}
                                        className="btn btn-primary">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CustomerHouseList;
