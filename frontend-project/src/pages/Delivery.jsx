import React, { useEffect, useState } from 'react';
import api from '../api/axios';

const empty = { deliveryCode: '', deliveryDate: '', quantityDelivered: '', deliveryStatus: 'Pending', shipmentNumber: '' };
const statuses = ['Pending', 'Delivered', 'Failed', 'Returned'];

const statusColor = {
  'Pending': 'bg-yellow-100 text-yellow-800',
  'Delivered': 'bg-green-100 text-green-800',
  'Failed': 'bg-red-100 text-red-800',
  'Returned': 'bg-orange-100 text-orange-800',
};

export default function Delivery() {
  const [deliveries, setDeliveries] = useState([]);
  const [shipments, setShipments] = useState([]);
  const [form, setForm] = useState(empty);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: '', type: '' });
  const [search, setSearch] = useState('');

  const fetchAll = () => {
    api.get('/deliveries').then(r => setDeliveries(r.data)).catch(() => {});
    api.get('/shipments').then(r => setShipments(r.data)).catch(() => {});
  };

  useEffect(() => { fetchAll(); }, []);

  const showMsg = (text, type = 'success') => {
    setMsg({ text, type });
    setTimeout(() => setMsg({ text: '', type: '' }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editMode) {
        await api.put(`/deliveries/${form.deliveryCode}`, form);
        showMsg('✅ Delivery updated!');
      } else {
        await api.post('/deliveries', form);
        showMsg('✅ Delivery added!');
      }
      setForm(empty);
      setEditMode(false);
      fetchAll();
    } catch (err) {
      showMsg('❌ ' + (err.response?.data?.message || 'Error'), 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (d) => {
    setForm({ ...d, deliveryDate: d.deliveryDate?.split('T')[0] });
    setEditMode(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (code) => {
    if (!window.confirm(`Delete delivery ${code}?`)) return;
    try {
      await api.delete(`/deliveries/${code}`);
      showMsg('✅ Delivery deleted!');
      fetchAll();
    } catch (err) {
      showMsg('❌ ' + (err.response?.data?.message || 'Error'), 'error');
    }
  };

  const filtered = deliveries.filter(d =>
    d.deliveryCode.toLowerCase().includes(search.toLowerCase()) ||
    (d.shipmentNumber || '').toLowerCase().includes(search.toLowerCase()) ||
    (d.supplierName || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🚚 Delivery Management</h1>
        <p className="text-gray-500 text-sm mt-1">Add, edit, and delete deliveries</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="card lg:col-span-1">
          <h2 className="text-lg font-bold text-gray-800 mb-4">
            {editMode ? '✏️ Edit Delivery' : '➕ Add New Delivery'}
          </h2>

          {msg.text && (
            <div className={`rounded-lg px-4 py-3 mb-4 text-sm ${
              msg.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'
            }`}>{msg.text}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="form-label">Delivery Code *</label>
              <input className="form-input" placeholder="e.g. DEL004" value={form.deliveryCode}
                onChange={e => setForm({ ...form, deliveryCode: e.target.value })}
                required disabled={editMode} />
            </div>
            <div>
              <label className="form-label">Delivery Date *</label>
              <input type="date" className="form-input" value={form.deliveryDate}
                onChange={e => setForm({ ...form, deliveryDate: e.target.value })} required />
            </div>
            <div>
              <label className="form-label">Quantity Delivered</label>
              <input type="number" className="form-input" placeholder="0" min="0" value={form.quantityDelivered}
                onChange={e => setForm({ ...form, quantityDelivered: e.target.value })} />
            </div>
            <div>
              <label className="form-label">Status</label>
              <select className="form-input" value={form.deliveryStatus}
                onChange={e => setForm({ ...form, deliveryStatus: e.target.value })}>
                {statuses.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">Shipment</label>
              <select className="form-input" value={form.shipmentNumber}
                onChange={e => setForm({ ...form, shipmentNumber: e.target.value })}>
                <option value="">-- Select Shipment --</option>
                {shipments.map(s => (
                  <option key={s.shipmentNumber} value={s.shipmentNumber}>
                    {s.shipmentNumber} – {s.destination || 'N/A'}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-2 pt-2">
              <button type="submit" disabled={loading} className="btn-primary flex-1">
                {loading ? '⏳ Saving...' : editMode ? 'Update' : '+ Add'}
              </button>
              <button type="button" onClick={() => { setForm(empty); setEditMode(false); }} className="btn-secondary">
                Clear
              </button>
            </div>
          </form>
        </div>

        {/* Table */}
        <div className="card lg:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-bold text-gray-800">Deliveries ({filtered.length})</h2>
            <input className="form-input sm:w-56" placeholder="🔍 Search..."
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="table-header">
                  <th className="px-3 py-3 text-left">Code</th>
                  <th className="px-3 py-3 text-left">Date</th>
                  <th className="px-3 py-3 text-left">Qty</th>
                  <th className="px-3 py-3 text-left">Status</th>
                  <th className="px-3 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan="5" className="text-center py-8 text-gray-400">No deliveries found</td></tr>
                ) : filtered.map((d, i) => (
                  <tr key={d.deliveryCode} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-3 py-3 font-mono font-medium text-blue-700">{d.deliveryCode}</td>
                    <td className="px-3 py-3">{d.deliveryDate?.split('T')[0]}</td>
                    <td className="px-3 py-3 font-semibold">{d.quantityDelivered}</td>
                    <td className="px-3 py-3">
                      <span className={`status-badge ${statusColor[d.deliveryStatus] || 'bg-gray-100 text-gray-700'}`}>
                        {d.deliveryStatus}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex gap-1">
                        <button onClick={() => handleEdit(d)} className="btn-warning">Edit</button>
                        <button onClick={() => handleDelete(d.deliveryCode)} className="btn-danger">Del</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
