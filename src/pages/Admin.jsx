import React, { useState } from 'react';

function Admin({ donations, requests, users }) {
  const [activeTab, setActiveTab] = useState('donations');

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'pending';
      case 'completed': return 'completed';
      case 'in-progress': return 'in-progress';
      default: return 'pending';
    }
  };

  return (
    <div>
      <div className="card">
        <h2>Admin Dashboard</h2>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button 
            onClick={() => setActiveTab('donations')}
            className={`btn ${activeTab === 'donations' ? '' : 'btn-secondary'}`}
          >
            Donations ({donations.length})
          </button>
          <button 
            onClick={() => setActiveTab('requests')}
            className={`btn ${activeTab === 'requests' ? '' : 'btn-secondary'}`}
          >
            Requests ({requests.length})
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`btn ${activeTab === 'users' ? '' : 'btn-secondary'}`}
          >
            Users ({users.length})
          </button>
        </div>

        {activeTab === 'donations' && (
          <div>
            <h3>Donations Management</h3>
            {donations.length === 0 ? (
              <p>No donations yet.</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Donor Name</th>
                    <th>Type</th>
                    <th>Quantity</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((donation) => (
                    <tr key={donation.id}>
                      <td>{donation.name}</td>
                      <td>{donation.donationType}</td>
                      <td>{donation.quantity}</td>
                      <td>{donation.date}</td>
                      <td>
                        <span className={`status ${getStatusColor(donation.status)}`}>
                          {donation.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn" style={{padding: '5px 10px', fontSize: '0.8rem'}}>
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'requests' && (
          <div>
            <h3>Help Requests Management</h3>
            {requests.length === 0 ? (
              <p>No requests yet.</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Requester Name</th>
                    <th>Type</th>
                    <th>Quantity</th>
                    <th>Urgency</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((request) => (
                    <tr key={request.id}>
                      <td>{request.name}</td>
                      <td>{request.requestType}</td>
                      <td>{request.quantity}</td>
                      <td>
                        <span className={`status ${request.urgency === 'critical' ? 'pending' : 'completed'}`}>
                          {request.urgency}
                        </span>
                      </td>
                      <td>{request.date}</td>
                      <td>
                        <span className={`status ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                      </td>
                      <td>
                        <button className="btn" style={{padding: '5px 10px', fontSize: '0.8rem'}}>
                          Match Donor
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {activeTab === 'users' && (
          <div>
            <h3>Users Management</h3>
            {users.length === 0 ? (
              <p>No users registered yet.</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Join Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className={`status ${user.role === 'admin' ? 'pending' : 'completed'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>{user.joinDate}</td>
                      <td>
                        <button className="btn" style={{padding: '5px 10px', fontSize: '0.8rem'}}>
                          Edit Role
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-3">
        <div className="card">
          <h3>📊 Total Donations</h3>
          <p style={{fontSize: '2rem', color: '#667eea'}}>{donations.length}</p>
        </div>
        <div className="card">
          <h3>🙏 Help Requests</h3>
          <p style={{fontSize: '2rem', color: '#f5576c'}}>{requests.length}</p>
        </div>
        <div className="card">
          <h3>👥 Registered Users</h3>
          <p style={{fontSize: '2rem', color: '#00f2fe'}}>{users.length}</p>
        </div>
      </div>
    </div>
  );
}

export default Admin;