import React, { useEffect, useState } from 'react';
import api from '../api/axios';

const types = ['all', 'daily', 'weekly', 'monthly'];

const statusColor = {
  'Pending': 'bg-yellow-100 text-yellow-800',
  'Delivered': 'bg-green-100 text-green-800',
  'In Transit': 'bg-blue-100 text-blue-800',
  'Cancelled': 'bg-red-100 text-red-800',
  'Failed': 'bg-red-100 text-red-800',
  'Returned': 'bg-orange-100 text-orange-800',
};

export default function Reports() {
  const [type, setType] = useState('all');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('deliveries');

  const fetchReport = (t) => {
    setLoading(true);
    api.get(`/reports?type=${t}`).then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { fetchReport(type); }, [type]);

  const statCards = [
    { label: 'Suppliers', value: data?.stats?.totalSuppliers || 0, icon: '🏭', color: 'bg-blue-600' },
    { label: 'Shipments', value: data?.stats?.totalShipments || 0, icon: '📦', color: 'bg-green-600' },
    { label: 'Deliveries', value: data?.stats?.totalDeliveries || 0, icon: '🚚', color: 'bg-yellow-500' },
    { label: 'Total Qty', value: data?.stats?.totalQuantity || 0, icon: '📊', color: 'bg-purple-600' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">📊 Reports</h1>
        <p className="text-gray-500 text-sm mt-1">View daily, weekly, and monthly supply chain reports</p>
      </div>

      {/* Period Filter */}
      <div className="card mb-6">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium text-gray-600 mr-2">Report Period:</span>
          {types.map(t => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                type === t
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t === 'all' ? 'All Time' : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
          <span className="ml-auto text-xs text-gray-400">
            {new Date().toLocaleDateString('en-RW', { dateStyle: 'full' })}
          </span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {statCards.map(card => (
          <div key={card.label} className="card flex items-center gap-3">
            <div className={`${card.color} text-white text-xl w-12 h-12 flex items-center justify-center rounded-xl flex-shrink-0`}>
              {card.icon}
            </div>
            <div>
              <div className="text-xl font-bold text-gray-800">{loading ? '...' : card.value}</div>
              <div className="text-xs text-gray-500">{card.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="card">
        <div className="flex gap-2 mb-4 border-b pb-3">
          {['deliveries', 'shipments', 'suppliers'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                activeTab === tab ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab === 'deliveries' ? '🚚 Deliveries' : tab === 'shipments' ? '📦 Shipments' : '🏭 Suppliers'}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-400">⏳ Loading report...</div>
        ) : (
          <>
            {/* Deliveries Table */}
            {activeTab === 'deliveries' && (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="table-header">
                      <th className="px-4 py-3 text-left">Code</th>
                      <th className="px-4 py-3 text-left">Date</th>
                      <th className="px-4 py-3 text-left">Quantity</th>
                      <th className="px-4 py-3 text-left">Status</th>
                      <th className="px-4 py-3 text-left">Supplier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(data?.deliveries || []).length === 0 ? (
                      <tr><td colSpan="5" className="text-center py-8 text-gray-400">No deliveries for this period</td></tr>
                    ) : (data?.deliveries || []).map((d, i) => (
                      <tr key={d.deliveryCode} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-4 py-3 font-mono text-blue-700">{d.deliveryCode}</td>
                        <td className="px-4 py-3">{d.deliveryDate?.split('T')[0]}</td>
                        <td className="px-4 py-3 font-semibold">{d.quantityDelivered}</td>
                        <td className="px-4 py-3">
                          <span className={`status-badge ${statusColor[d.deliveryStatus] || 'bg-gray-100'}`}>
                            {d.deliveryStatus}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-600">{d.supplierName || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Shipments Table */}
            {activeTab === 'shipments' && (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="table-header">
                      <th className="px-4 py-3 text-left">Number</th>
                      <th className="px-4 py-3 text-left">Date</th>
                      <th className="px-4 py-3 text-left">Status</th>
                      <th className="px-4 py-3 text-left">Destination</th>
                      <th className="px-4 py-3 text-left">Supplier</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(data?.shipments || []).length === 0 ? (
                      <tr><td colSpan="5" className="text-center py-8 text-gray-400">No shipments for this period</td></tr>
                    ) : (data?.shipments || []).map((s, i) => (
                      <tr key={s.shipmentNumber} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-4 py-3 font-mono text-blue-700">{s.shipmentNumber}</td>
                        <td className="px-4 py-3">{s.shipmentDate?.split('T')[0]}</td>
                        <td className="px-4 py-3">
                          <span className={`status-badge ${statusColor[s.shipmentStatus] || 'bg-gray-100'}`}>
                            {s.shipmentStatus}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-600">{s.destination || '-'}</td>
                        <td className="px-4 py-3 text-gray-600">{s.supplierName || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Suppliers Table */}
            {activeTab === 'suppliers' && (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="table-header">
                      <th className="px-4 py-3 text-left">Code</th>
                      <th className="px-4 py-3 text-left">Name</th>
                      <th className="px-4 py-3 text-left">Telephone</th>
                      <th className="px-4 py-3 text-left">Email</th>
                      <th className="px-4 py-3 text-left">Address</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(data?.suppliers || []).length === 0 ? (
                      <tr><td colSpan="5" className="text-center py-8 text-gray-400">No suppliers found</td></tr>
                    ) : (data?.suppliers || []).map((s, i) => (
                      <tr key={s.supplierCode} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-4 py-3 font-mono text-blue-700">{s.supplierCode}</td>
                        <td className="px-4 py-3 font-medium">{s.supplierName}</td>
                        <td className="px-4 py-3 text-gray-600">{s.telephone || '-'}</td>
                        <td className="px-4 py-3 text-gray-600">{s.email || '-'}</td>
                        <td className="px-4 py-3 text-gray-600">{s.address || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
