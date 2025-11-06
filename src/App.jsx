import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Donor from './pages/Donor';
import Receiver from './pages/Receiver';
import Admin from './pages/Admin';
import Delivery from './pages/Delivery';
import Login from './pages/Login';
import Signup from './pages/Signup';
import './App.css';

function App() {
  const [donations, setDonations] = useState([]);
  const [requests, setRequests] = useState([]);
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const addDonation = (donation) => {
    setDonations([...donations, { ...donation, id: Date.now() }]);
  };

  const addRequest = (request) => {
    setRequests([...requests, { ...request, id: Date.now() }]);
  };

  const addUser = (user) => {
    setUsers([...users, { ...user, id: Date.now() }]);
  };

  return (
    <Router>
      <div className="App">
        <Navbar currentUser={currentUser} setCurrentUser={setCurrentUser} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/donor" element={<Donor onAddDonation={addDonation} />} />
            <Route path="/receiver" element={<Receiver donations={donations} onAddRequest={addRequest} />} />
            <Route path="/admin" element={<Admin donations={donations} requests={requests} users={users} />} />
            <Route path="/delivery" element={<Delivery donations={donations} requests={requests} />} />
            <Route path="/login" element={<Login users={users} setCurrentUser={setCurrentUser} />} />
            <Route path="/signup" element={<Signup onAddUser={addUser} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;