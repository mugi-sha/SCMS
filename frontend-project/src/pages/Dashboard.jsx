import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reports').then(res => {
      setStats(res.data.stats);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Total Suppliers', value: stats?.totalSuppliers || 0, icon: '🏭', color: 'bg-blue-600' },
    { label: 'Total Shipments', value: stats?.totalShipments || 0, icon: '📦', color: 'bg-green-600' },
    { label: 'Total Deliveries', value: stats?.totalDeliveries || 0, icon: '🚚', color: 'bg-yellow-500' },
    { label: 'Total Quantity Delivered', value: stats?.totalQuantity || 0, icon: '📊', color: 'bg-purple-600' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome to the Supply Chain Management System</p>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-500">⏳ Loading stats...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {cards.map(card => (
            <div key={card.label} className="card flex items-center gap-4">
              <div className={`${card.color} text-white text-2xl w-14 h-14 flex items-center justify-center rounded-xl flex-shrink-0`}>
                {card.icon}
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-800">{card.value}</div>
                <div className="text-sm text-gray-500">{card.label}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Links */}
      <div className="card">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Quick Navigation</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Manage Suppliers', href: '/suppliers', icon: '🏭', color: 'border-blue-500 hover:bg-blue-50' },
            { label: 'Manage Shipments', href: '/shipments', icon: '📦', color: 'border-green-500 hover:bg-green-50' },
            { label: 'Manage Deliveries', href: '/deliveries', icon: '🚚', color: 'border-yellow-500 hover:bg-yellow-50' },
            { label: 'View Reports', href: '/reports', icon: '📊', color: 'border-purple-500 hover:bg-purple-50' },
          ].map(item => (
            <a
              key={item.label}
              href={item.href}
              className={`border-2 ${item.color} rounded-xl p-4 text-center transition-colors cursor-pointer block`}
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <div className="text-sm font-medium text-gray-700">{item.label}</div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
