import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ currentUser, setCurrentUser }) {
  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          DonateConnect
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/donor">Donate</Link></li>
          <li><Link to="/receiver">Request Help</Link></li>
          <li><Link to="/delivery">Deliveries</Link></li>
          {currentUser?.role === 'admin' && (
            <li><Link to="/admin">Admin</Link></li>
          )}
          {currentUser ? (
            <li>
              <span>Welcome, {currentUser.name}</span>
              <button onClick={handleLogout} className="btn" style={{marginLeft: '10px', padding: '5px 10px'}}>Logout</button>
            </li>
          ) : (
            <>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/signup">Signup</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;