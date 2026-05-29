import React, { useEffect, useMemo, useState } from 'react';
import { OrdersList } from './OrdersList';
import './App.css';

export interface Garment {
  id: string;
  description: string;
  status: 'received' | 'in_cleaning' | 'ready' | 'delivered';
}

export interface Order {
  id: string;
  customerName: string;
  createdAt: string;
  garments: Garment[];
}

export const App: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    fetchOrders();

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    const refresh = setInterval(() => {
      fetchOrders();
    }, 10000);

    return () => {
      clearInterval(timer);
      clearInterval(refresh);
    };
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        'http://localhost:3001/api/orders'
      );

      const data = await res.json();

      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders');
    } finally {
      setLoading(false);
    }
  };

  const filteredOrders = useMemo(() => {
    return orders.filter((order) =>
      order.customerName
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [orders, search]);

  const totalGarments = orders.reduce(
    (acc, order) => acc + order.garments.length,
    0
  );

  return (
    <div className={darkMode ? 'dark app-container' : 'light app-container'}>
      <div className="top-bar">
        <h1 className="title">QDC Smart Dashboard</h1>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? '☀ Light' : '🌙 Dark'}
        </button>
      </div>

      <p className="subtitle">
        AI Powered Laundry Management System
      </p>

      <div className="clock">
        {time.toLocaleTimeString()}
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <h2>{orders.length}</h2>
          <p>Total Orders</p>
        </div>

        <div className="stat-card">
          <h2>{totalGarments}</h2>
          <p>Total Garments</p>
        </div>
      </div>

      <div className="controls">
        <input
          className="search-input"
          type="text"
          placeholder="Search customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="filter-select"
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="all">All Status</option>
          <option value="received">Received</option>
          <option value="in_cleaning">In Cleaning</option>
          <option value="ready">Ready</option>
          <option value="delivered">Delivered</option>
        </select>
      </div>

      {loading ? (
        <div className="loading">Loading Orders...</div>
      ) : (
        <OrdersList
          orders={filteredOrders}
          selectedStatus={selectedStatus}
        />
      )}
    </div>
  );
};