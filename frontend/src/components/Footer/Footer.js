import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      width: "100%",
      backgroundColor: "#333",
      color: "#fff",
      textAlign: "center",
      padding: "2rem 1rem",
    }}>
      {/* Quick Links Section */}
      <div style={{
        display: "flex",
        justifyContent: "space-around",
        flexWrap: "wrap",
        maxWidth: "1200px",
        margin: "0 auto",
      }}>
        {/* About Section */}
        <div>
          <p style={{ fontSize: "0.9rem", lineHeight: "1.6" }}>
            MyApp is your trusted partner for finding the best rental homes and spaces.
            We provide easy access to verified listings and seamless experiences for tenants and landlords.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 style={{ marginBottom: "1rem" }}>Quick Links</h3>
          <ul style={{
            listStyleType: "none",
            padding: 0,
          }}>
            <li><a href="#explore" style={{ color: "#ffc107", textDecoration: "none" }}>Explore Rentals</a></li>
            <li><a href="about" style={{ color: "#ffc107", textDecoration: "none" }}>About Us</a></li>
            <li><a href="contact" style={{ color: "#ffc107", textDecoration: "none" }}>Contact Us</a></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h3 style={{ marginBottom: "1rem" }}>Contact</h3>
          <p style={{ fontSize: "0.9rem", lineHeight: "1.6" }}>
            Email: support@myapp.com<br />
            Phone: +1 (123) 456-7890<br />
            Address: 1234 Main Street, Hometown, USA
          </p>
        </div>
      </div>

      {/* Social Media Section */}
      <div style={{
        marginTop: "2rem",
        display: "flex",
        justifyContent: "center",
        gap: "1rem",
      }}>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: "#4267B2", fontSize: "1.5rem" }}>
          <i className="fab fa-facebook"></i> {/* Replace with an icon library like FontAwesome */}
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: "#1DA1F2", fontSize: "1.5rem" }}>
          <i className="fab fa-twitter"></i>
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: "#C13584", fontSize: "1.5rem" }}>
          <i className="fab fa-instagram"></i>
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: "#0077B5", fontSize: "1.5rem" }}>
          <i className="fab fa-linkedin"></i>
        </a>
      </div>

      {/* Copyright Section */}
      <div style={{
        marginTop: "1rem",
        fontSize: "0.9rem",
        color: "#bbb",
      }}>
        © {new Date().getFullYear()} MyApp. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
