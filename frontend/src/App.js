import React from 'react';
import { Routes, Route } from 'react-router-dom'; // Import Routes and Route
import Navbar from './components/Navbar/Navbar'; // Import your Navbar
import Home from './components/Home/Home';// Import your Home component
import About from './components/About/About';// Import your About component
import Contact from './components/Contact/Contact'; 
import Login from './components/Login/Login'
import Signup from './components/Signup/Signup'
import Admin from './components/Admin/AdminDashboard'
import AddHouse from './components/Admin//AddHouse'
import HouseDetails from './components/Admin/HouseDetails';
import CustomerHouseList from './components/Customer/CustomerHouseList';
import CustomerHouseDetails from './components/Customer/CustomerHouseDetails';
import EditHouse from './components/Admin/EditHouse';

function App() {
    return (
        <div>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} /> {/* Default Route */}
                <Route path="/about" element={<About />} /> {/* About Route */}
                <Route path="/contact" element={<Contact />} /> {/* Contact Route */}
                <Route path="/login" element={<Login />} /> {/* Login Route */}
                <Route path="/signup" element={<Signup />} /> {/* Login Route */}
                <Route path="/admin-dashboard" element={<Admin />} />
                <Route path="/add-house" element={<AddHouse />} />
                <Route path="/house-details/:id" element={<HouseDetails />} />
                <Route path="/houses" element={<CustomerHouseList />} />
                <Route path="/customerhouse-details/:id" element={<CustomerHouseDetails />} />
                <Route path="/edit-house/:id" element={<EditHouse />} />
            </Routes>
        </div>
    );
}

export default App;
