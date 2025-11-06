import React, { useState } from 'react';

function Delivery({ donations, requests }) {
  const [activeTab, setActiveTab] = useState('ongoing');

  // Mock delivery data based on donations and requests
  const mockDeliveries = [
    {
      id: 1,
      donorName: 'John Doe',
      receiverName: 'Jane Smith',
      item: 'Food Packages',
      quantity: '5 bags',
      status: 'in-progress',
      pickupAddress: '123 Main St, City',
      deliveryAddress: '456 Oak Ave, City',
      estimatedTime: '2 hours',
      date: new Date().toLocaleDateString()
    },
    {
      id: 2,
      donorName: 'Alice Johnson',
      receiverName: 'Bob Wilson',
      item: 'Winter Clothes',
      quantity: '10 pieces',
      status: 'completed',
      pickupAddress: '789 Pine St, City',
      deliveryAddress: '321 Elm St, City',
      completedTime: '1 day ago',
      date: new Date(Date.now() - 86400000).toLocaleDateString()
    },
    {
      id: 3,
      donorName: 'Mike Brown',
      receiverName: 'Sarah Davis',
      item: 'Books',
      quantity: '20 books',
      status: 'pending',
      pickupAddress: '555 Cedar Rd, City',
      deliveryAddress: '777 Maple Dr, City',
      scheduledTime: 'Tomorrow 10 AM',
      date: new Date().toLocaleDateString()
    }
  ];

  const ongoingDeliveries = mockDeliveries.filter(d => d.status === 'in-progress' || d.status === 'pending');
  const completedDeliveries = mockDeliveries.filter(d => d.status === 'completed');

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
        <h2>Delivery Management</h2>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button 
            onClick={() => setActiveTab('ongoing')}
            className={`btn ${activeTab === 'ongoing' ? '' : 'btn-secondary'}`}
          >
            Ongoing Deliveries ({ongoingDeliveries.length})
          </button>
          <button 
            onClick={() => setActiveTab('completed')}
            className={`btn ${activeTab === 'completed' ? '' : 'btn-secondary'}`}
          >
            Completed Deliveries ({completedDeliveries.length})
          </button>
        </div>

        {activeTab === 'ongoing' && (
          <div>
            <h3>Ongoing & Pending Deliveries</h3>
            {ongoingDeliveries.length === 0 ? (
              <p>No ongoing deliveries at the moment.</p>
            ) : (
              <div className="grid grid-2">
                {ongoingDeliveries.map((delivery) => (
                  <div key={delivery.id} className="card">
                    <h4>{delivery.item}</h4>
                    <p><strong>From:</strong> {delivery.donorName}</p>
                    <p><strong>To:</strong> {delivery.receiverName}</p>
                    <p><strong>Quantity:</strong> {delivery.quantity}</p>
                    <p><strong>Status:</strong> <span className={`status ${getStatusColor(delivery.status)}`}>{delivery.status}</span></p>
                    <p><strong>Pickup:</strong> {delivery.pickupAddress}</p>
                    <p><strong>Delivery:</strong> {delivery.deliveryAddress}</p>
                    {delivery.estimatedTime && (
                      <p><strong>ETA:</strong> {delivery.estimatedTime}</p>
                    )}
                    {delivery.scheduledTime && (
                      <p><strong>Scheduled:</strong> {delivery.scheduledTime}</p>
                    )}
                    <div style={{ marginTop: '15px' }}>
                      <button className="btn" style={{ marginRight: '10px', padding: '5px 15px' }}>
                        Track Delivery
                      </button>
                      <button className="btn btn-success" style={{ padding: '5px 15px' }}>
                        Update Status
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'completed' && (
          <div>
            <h3>Completed Deliveries</h3>
            {completedDeliveries.length === 0 ? (
              <p>No completed deliveries yet.</p>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Donor</th>
                    <th>Receiver</th>
                    <th>Quantity</th>
                    <th>Completed</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {completedDeliveries.map((delivery) => (
                    <tr key={delivery.id}>
                      <td>{delivery.item}</td>
                      <td>{delivery.donorName}</td>
                      <td>{delivery.receiverName}</td>
                      <td>{delivery.quantity}</td>
                      <td>{delivery.completedTime}</td>
                      <td>{delivery.date}</td>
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
      </div>

      <div className="grid grid-3">
        <div className="card">
          <h3>🚚 Total Deliveries</h3>
          <p style={{fontSize: '2rem', color: '#667eea'}}>{mockDeliveries.length}</p>
        </div>
        <div className="card">
          <h3>⏳ In Progress</h3>
          <p style={{fontSize: '2rem', color: '#f5576c'}}>{ongoingDeliveries.length}</p>
        </div>
        <div className="card">
          <h3>✅ Completed</h3>
          <p style={{fontSize: '2rem', color: '#00f2fe'}}>{completedDeliveries.length}</p>
        </div>
      </div>
    </div>
  );
}

export default Delivery;