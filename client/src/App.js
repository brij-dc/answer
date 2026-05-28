import React, { useEffect, useState } from 'react';
import { fetchOrders } from './api';

const STATUS_OPTIONS = ['ALL', 'PENDING', 'IN_PROGRESS', 'READY', 'DELIVERED'];

function App() {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchOrders(statusFilter === 'ALL' ? undefined : statusFilter);
        setOrders(data);
      } catch (err) {
        setError(err.message || 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [statusFilter]);

  return (
    <div style={{ padding: '16px', fontFamily: 'sans-serif' }}>
      <h1>LaundryFlow – Orders Dashboard</h1>

      <div style={{ marginBottom: '12px' }}>
        <label htmlFor="statusFilter">Status filter: </label>
        <select
          id="statusFilter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {/* TODO (Implementation Task B): Add a customer name search input here and filter orders client-side */}

      {loading && <p>Loading orders...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!loading && !error && (
        <table border="1" cellPadding="8" cellSpacing="0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Items</th>
              <th>Total (₹)</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center' }}>
                  No orders found.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.id}</td>
                  <td>{order.customerName}</td>
                  <td>{order.status}</td>
                  <td>{order.items.join(', ')}</td>
                  <td>{order.totalAmount}</td>
                  <td>{new Date(order.createdAt).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
