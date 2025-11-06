import React, { useState } from 'react';

function Donor({ onAddDonation }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    donationType: 'money',
    quantity: '',
    address: '',
    notes: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddDonation({
      ...formData,
      status: 'pending',
      date: new Date().toLocaleDateString()
    });
    alert('Donation submitted successfully!');
    setFormData({
      name: '',
      email: '',
      phone: '',
      donationType: 'money',
      quantity: '',
      address: '',
      notes: ''
    });
  };

  return (
    <div>
      <div className="card">
        <h2>Make a Donation</h2>
        <p>Fill out the form below to donate and help those in need.</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Donation Type</label>
            <select
              name="donationType"
              value={formData.donationType}
              onChange={handleChange}
            >
              <option value="money">Money</option>
              <option value="food">Food</option>
              <option value="clothes">Clothes</option>
              <option value="blood">Blood</option>
              <option value="books">Books</option>
              <option value="toys">Toys</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Quantity/Amount</label>
            <input
              type="text"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="e.g., $100, 5 bags, 2 units"
              required
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              required
            />
          </div>

          <div className="form-group">
            <label>Additional Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="3"
              placeholder="Any special instructions or details"
            />
          </div>

          <button type="submit" className="btn">Submit Donation</button>
        </form>
      </div>
    </div>
  );
}

export default Donor;