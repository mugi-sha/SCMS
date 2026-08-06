import React, { useEffect, useState } from 'react';
import api from '../api/axios';

const empty = { supplierCode: '', supplierName: '', telephone: '', address: '', email: '' };

export default function Supplier() {
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ text: '', type: '' });
  const [search, setSearch] = useState('');

  const fetchSuppliers = () => {
    api.get('/suppliers').then(r => setSuppliers(r.data)).catch(() => {});
  };

  useEffect(() => { fetchSuppliers(); }, []);

  const showMsg = (text, type = 'success') => {
    setMsg({ text, type });
    setTimeout(() => setMsg({ text: '', type: '' }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post('/suppliers', form);
      showMsg('✅ Supplier added successfully!');
      setForm(empty);
      fetchSuppliers();
    } catch (err) {
      showMsg('❌ ' + (err.response?.data?.message || 'Error adding supplier'), 'error');
    } finally {
      setLoading(false);
    }
  };

  const filtered = suppliers.filter(s =>
    s.supplierName.toLowerCase().includes(search.toLowerCase()) ||
    s.supplierCode.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🏭 Supplier Management</h1>
        <p className="text-gray-500 text-sm mt-1">Add and view suppliers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add Supplier Form */}
        <div className="card lg:col-span-1">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Add New Supplier</h2>

          {msg.text && (
            <div className={`rounded-lg px-4 py-3 mb-4 text-sm ${
              msg.type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'
            }`}>{msg.text}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="form-label">Supplier Code *</label>
              <input className="form-input" placeholder="e.g. SUP004" value={form.supplierCode}
                onChange={e => setForm({ ...form, supplierCode: e.target.value })} required />
            </div>
            <div>
              <label className="form-label">Supplier Name *</label>
              <input className="form-input" placeholder="Company name" value={form.supplierName}
                onChange={e => setForm({ ...form, supplierName: e.target.value })} required />
            </div>
            <div>
              <label className="form-label">Telephone</label>
              <input className="form-input" placeholder="+250 788 000 000" value={form.telephone}
                onChange={e => setForm({ ...form, telephone: e.target.value })} />
            </div>
            <div>
              <label className="form-label">Address</label>
              <input className="form-input" placeholder="Street, City" value={form.address}
                onChange={e => setForm({ ...form, address: e.target.value })} />
            </div>
            <div>
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="email@example.com" value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="flex gap-2 pt-2">
              <button type="submit" disabled={loading} className="btn-primary flex-1">
                {loading ? '⏳ Saving...' : '+ Add Supplier'}
              </button>
              <button type="button" onClick={() => setForm(empty)} className="btn-secondary">
                Clear
              </button>
            </div>
          </form>
        </div>

        {/* Supplier List */}
        <div className="card lg:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h2 className="text-lg font-bold text-gray-800">Supplier List ({filtered.length})</h2>
            <input
              className="form-input sm:w-56"
              placeholder="🔍 Search suppliers..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full text-sm">
              <thead>
                <tr className="table-header">
                  <th className="px-4 py-3 text-left">Code</th>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left hidden md:table-cell">Telephone</th>
                  <th className="px-4 py-3 text-left hidden lg:table-cell">Email</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan="4" className="text-center py-8 text-gray-400">No suppliers found</td></tr>
                ) : filtered.map((s, i) => (
                  <tr key={s.supplierCode} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-4 py-3 font-mono font-medium text-blue-700">{s.supplierCode}</td>
                    <td className="px-4 py-3 font-medium">{s.supplierName}</td>
                    <td className="px-4 py-3 text-gray-600 hidden md:table-cell">{s.telephone || '-'}</td>
                    <td className="px-4 py-3 text-gray-600 hidden lg:table-cell">{s.email || '-'}</td>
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
