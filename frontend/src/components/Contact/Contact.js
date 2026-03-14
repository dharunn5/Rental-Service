import React, { useState } from 'react';
import './Contact.css'; // Import the custom CSS file

const Contact = () => {
    const [showAlert, setShowAlert] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowAlert(true);
        setTimeout(() => {
            setShowAlert(false);
        }, 3000); // Hide the alert after 3 seconds

        // Clear form fields
        setFormData({
            name: '',
            email: '',
            message: '',
        });
    };

    return (
        <div
            className="container d-flex justify-content-center align-items-center min-vh-100"
            style={{ background: "linear-gradient(135deg, #f8f9fa, #e9ecef)" }}
        >
            <div className="row w-100">
                <div className="col-12 col-md-6 mx-auto text-center">
                    <h2>Contact Us</h2>
                    <p>If you have any questions, feel free to reach out to us!</p>

                    {showAlert && (
                        <div className="alert alert-success text-center" role="alert">
                            Thank you for contacting us! We'll get back to you soon.
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">Name</label>
                            <input
                                type="text"
                                className="form-control"
                                id="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                id="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="message" className="form-label">Message</label>
                            <textarea
                                className="form-control"
                                id="message"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary w-100">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
