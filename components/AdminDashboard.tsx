
import React, { useState, useEffect } from 'react';
import { dbService } from '../services/db';
import { Order, Analytics } from '../types';

export const AdminDashboard: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<Analytics>({ totalLeads: 0, totalSales: 0, totalRevenue: 0 });
  const [trackingInputs, setTrackingInputs] = useState<Record<string, string>>({});

  const loadData = () => {
    const fetchedOrders = dbService.getOrders();
    setOrders(fetchedOrders);
    setStats(dbService.getAnalytics());
    
    // Initialize inputs with existing tracking IDs
    const inputs: Record<string, string> = {};
    fetchedOrders.forEach(o => {
      if (o.trackingId) inputs[o.id] = o.trackingId;
    });
    setTrackingInputs(inputs);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleMarkAsPaid = (id: string) => {
    dbService.markAsPaid(id);
    loadData();
  };

  const handleTrackingChange = (id: string, value: string) => {
    setTrackingInputs(prev => ({ ...prev, [id]: value }));
  };

  const handleSendTracking = (id: string) => {
    const trackingId = trackingInputs[id];
    if (!trackingId || trackingId.trim() === '') {
      alert("Please enter a valid tracking ID");
      return;
    }

    // 1. Update database
    dbService.updateTrackingId(id, trackingId);
    
    // 2. Refresh local data
    loadData();

    // 3. Open WhatsApp with tracking info
    const link = dbService.getTrackingWhatsAppLink(trackingId);
    window.open(link, '_blank');
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500">Track your sales and leads performance.</p>
        </div>
        <button 
          onClick={loadData}
          className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-2"
        >
          <i className="fas fa-sync-alt"></i> Refresh Data
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Clicks (Leads)</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalLeads}</p>
          <div className="mt-2 text-blue-500 text-xs flex items-center gap-1">
             <i className="fas fa-arrow-up"></i> Every click logged
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Successful Sales</p>
          <p className="text-3xl font-bold text-green-600 mt-1">{stats.totalSales}</p>
          <div className="mt-2 text-green-500 text-xs flex items-center gap-1">
             <i className="fas fa-check-circle"></i> Marked as paid
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Revenue</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">${stats.totalRevenue.toFixed(2)}</p>
          <div className="mt-2 text-purple-500 text-xs flex items-center gap-1">
             <i className="fas fa-dollar-sign"></i> Confirmed income
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-semibold text-lg">Recent Lead Inquiries</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-medium">
              <tr>
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">India Post Tracking</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-400">
                    No orders logged yet. Share your catalog!
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-800">{order.productName}</div>
                      <div className="text-gray-400 text-xs">{new Date(order.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">${order.amount.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        order.status === 'paid' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <input 
                          type="text"
                          placeholder="Consignment No."
                          value={trackingInputs[order.id] || ''}
                          onChange={(e) => handleTrackingChange(order.id, e.target.value)}
                          className="text-xs border border-gray-200 rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500 w-32"
                        />
                        <button 
                          onClick={() => handleSendTracking(order.id)}
                          className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                          title="Save and Send WhatsApp"
                        >
                          <i className="fab fa-whatsapp"></i> Send
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {order.status === 'pending' && (
                        <button 
                          onClick={() => handleMarkAsPaid(order.id)}
                          className="text-sm bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded transition-colors"
                        >
                          Mark Paid
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
