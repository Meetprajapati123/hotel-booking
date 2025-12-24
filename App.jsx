import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState } from "react";

import Login from './pages/login'
import Register from './pages/register'
import Sample from './pages/sample';
import "@fortawesome/fontawesome-free/css/all.min.css";
import Frame11 from './pages/sample1';
import About from './pages/About';
import Conclusion from './pages/Conclusion';
import Bookings from './pages/booking';
import Comp from './pages/compbooking';
import RoomDetails from './pages/RoomDetails';
import pr3 from "./assets/prf3.jpg";


function Footer() {
  const location = useLocation();

  if (location.pathname === "/login" || location.pathname === "/contact") {
    return null;
  }

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-sec">
          <h2>The Grand Haven</h2>
          <p>Experience luxury redefined in the heart of the city. Your comfort is our commitment.</p>

          <div className="footer-social">
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-linkedin"></i>
          </div>
        </div>

        <div className="footer-sec">
          <h3>Quick Links</h3>
          <p>Rooms & Suites</p>
          <p>Amenities</p>
          <p>Dining</p>
          <p>Events</p>
          <p>Special Offers</p>
        </div>

        <div className="footer-sec">
          <h3>Services</h3>
          <p>Concierge</p>
          <p>Room Service</p>
          <p>Spa & Wellness</p>
          <p>Business Center</p>
          <p>Airport Shuttle</p>
        </div>

        <div className="footer-sec">
          <h3>Contact Info</h3>
          <p><i className="fa-solid fa-location-dot"></i> 123 Grand Avenue, Downtown</p>
          <p><i className="fa-solid fa-phone"></i> (555) 123-4567</p>
          <p><i className="fa-solid fa-envelope"></i> info@grandhaven.com</p>
        </div>

      </div>

      <div className="copyright">
        © 2024 The Grand Haven Hotel. All rights reserved.
      </div>
    </footer>
  );
}


function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="profile-topbar">
      <h2 className="brand">Luxe Haven</h2>

      <div
        className={`hamburger ${open ? "active" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <nav className={`nav-links ${open ? "show" : ""}`}>
        <Link to="/sample" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/sample1" onClick={() => setOpen(false)}>Rooms</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/booking" onClick={() => setOpen(false)}>Book</Link>
        <Link to="/Conclusion" onClick={() => setOpen(false)}>Conclusion</Link>
        <Link to="/compbook" onClick={() => setOpen(false)}>Compbooking</Link>
        <Link to="/rmdet" onClick={() => setOpen(false)}>Roomdetails</Link>
      </nav>

      <div className="user-mini">
        <img src={pr3} alt="user" />
        <span>Sarah Johnson</span>
      </div>
    </header>
  );
}



function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Sample />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Register />} />
          <Route path="/sample" element={<Sample />} />
          <Route path="/sample1" element={<Frame11 />} />
          <Route path="/About" element={<About />} />
          <Route path="/booking" element={<Bookings />} />
          <Route path="/Conclusion" element={<Conclusion />} />
          <Route path="/compbook" element={<Comp />} />
          <Route path="/rmdet" element={<RoomDetails />} />
        </Routes>
        <Footer />
      </BrowserRouter>

    </div>
  )
}

export default App
