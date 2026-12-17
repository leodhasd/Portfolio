import React, { useState } from 'react';
import axios from 'axios';

const Track = () => {
  const [searchId, setSearchId] = useState('');
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const stages = ['Order Placed', 'Packed', 'Shipped', 'Delivered'];

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!searchId) return;
    setError('');
    setOrder(null);
    try {
      const res = await axios.get(`http://localhost:5001/track/${searchId}`);
      setOrder(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Order not found or server error');
    }
  };

  const currentStageIndex = order ? stages.indexOf(order.OrderStatus) : -1;

  return (
    <div className="track-wrapper">
      <style>{`
        .track-wrapper {
          max-width: 550px;
          margin: 40px auto;
          padding: 25px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }
        .track-title {
          margin-top: 0;
          color: #222;
          text-align: center;
        }
        .track-form {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        .track-input {
          flex: 1;
          padding: 10px 14px;
          border: 1px solid #ccc;
          border-radius: 6px;
          font-size: 15px;
          outline: none;
        }
        .track-input:focus {
          border-color: #2563eb;
        }
        .track-btn {
          padding: 10px 20px;
          background-color: #2563eb;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        .track-btn:hover {
          background-color: #1d4ed8;
        }
        .track-error {
          color: #dc2626;
          background: #fee2e2;
          padding: 10px;
          border-radius: 6px;
          text-align: center;
          font-size: 14px;
        }
        .order-card {
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 20px;
          background: #f9fafb;
        }
        .order-card h3 {
          margin-top: 0;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 10px;
          color: #111827;
        }
        .order-info p {
          margin: 8px 0;
          color: #374151;
          font-size: 15px;
        }
        .progress-container {
          display: flex;
          justify-content: space-between;
          gap: 6px;
          margin-top: 25px;
        }
        .stage-step {
          flex: 1;
          text-align: center;
          padding: 10px 6px;
          border-radius: 6px;
          background-color: #e5e7eb;
          color: #6b7280;
          font-size: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .stage-step.active {
          background-color: #16a34a;
          color: #ffffff;
        }
      `}</style>

      <h2 className="track-title">Track Your Order</h2>

      <form className="track-form" onSubmit={handleTrack}>
        <input
          type="number"
          className="track-input"
          placeholder="Enter Order / Product ID (Proid)"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button type="submit" className="track-btn">
          Track
        </button>
      </form>

      {error && <div className="track-error">{error}</div>}

      {order && (
        <div className="order-card">
          <h3>Order #{order.Proid}</h3>
          <div className="order-info">
            <p><strong>Product:</strong> {order.Proname}</p>
            <p><strong>Quantity:</strong> {order.Qty}</p>
            <p><strong>Total Price:</strong> ₹{order.Proprice * order.Qty}</p>
            <p><strong>Current Status:</strong> {order.OrderStatus}</p>
          </div>

          <div className="progress-container">
            {stages.map((stage, index) => (
              <div
                key={stage}
                className={`stage-step ${index <= currentStageIndex ? 'active' : ''}`}
              >
                {stage}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Track;
