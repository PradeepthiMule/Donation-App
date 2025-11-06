import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Welcome to DonateConnect</h1>
        <p>Connecting generous donors with those in need. Make a difference today.</p>
        <div className="hero-buttons">
          <Link to="/donor" className="btn">Donate Now</Link>
          <Link to="/receiver" className="btn btn-secondary">Request Help</Link>
        </div>
      </section>

      <div className="grid grid-3">
        <div className="card">
          <h3>🤝 Easy Donations</h3>
          <p>Donate money, food, clothes, blood, and more with just a few clicks.</p>
        </div>
        <div className="card">
          <h3>📍 Local Impact</h3>
          <p>Connect with people in your community who need help the most.</p>
        </div>
        <div className="card">
          <h3>📊 Track Progress</h3>
          <p>See the real impact of your donations and help delivered.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;