import React, { useState } from 'react';

function Receiver({ donations, onAddRequest }) {
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    requestType: 'money',
    quantity: '',
    address: '',
    urgency: 'medium',
    reason: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddRequest({
      ...formData,
      status: 'pending',
      date: new Date().toLocaleDateString()
    });
    alert('Request submitted successfully!');
    setFormData({
      name: '',
      email: '',
      phone: '',
      requestType: 'money',
      quantity: '',
      address: '',
      urgency: 'medium',
      reason: ''
    });
    setShowRequestForm(false);
  };

  const filteredDonations = donations.filter(donation =>
    donation.donationType.toLowerCase().includes(searchFilter.toLowerCase()) ||
    donation.name.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div>
      <div className="card">
        <h2>Available Donations</h2>
        <div className="form-group">
          <input
            type="text"
            placeholder="Search donations by type or donor name..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
          />
        </div>
        
        <button 
          onClick={() => setShowRequestForm(!showRequestForm)}
          className="btn btn-secondary"
          style={{ marginBottom: '20px' }}
        >
          {showRequestForm ? 'Hide Request Form' : 'Request Help'}
        </button>

        {showRequestForm && (
          <div className="card">
            <h3>Request Help</h3>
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
                <label>Request Type</label>
                <select
                  name="requestType"
                  value={formData.requestType}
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
                <label>Quantity/Amount Needed</label>
                <input
                  type="text"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Urgency Level</label>
                <select
                  name="urgency"
                  value={formData.urgency}
                  onChange={handleChange}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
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
                <label>Reason for Request</label>
                <textarea
                  name="reason"
                  value={formData.reason}
                  onChange={handleChange}
                  rows="3"
                  required
                />
              </div>

              <button type="submit" className="btn">Submit Request</button>
            </form>
          </div>
        )}
      </div>

      <div className="card">
        <h3>Available Donations ({filteredDonations.length})</h3>
        {filteredDonations.length === 0 ? (
          <p>No donations available at the moment.</p>
        ) : (
          <div className="grid grid-2">
            {filteredDonations.map((donation) => (
              <div key={donation.id} className="card">
                <h4>{donation.donationType.charAt(0).toUpperCase() + donation.donationType.slice(1)}</h4>
                <p><strong>Donor:</strong> {donation.name}</p>
                <p><strong>Quantity:</strong> {donation.quantity}</p>
                <p><strong>Date:</strong> {donation.date}</p>
                <p><strong>Status:</strong> <span className={`status ${donation.status}`}>{donation.status}</span></p>
                {donation.notes && <p><strong>Notes:</strong> {donation.notes}</p>}
                <button className="btn btn-success">Contact Donor</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Receiver;