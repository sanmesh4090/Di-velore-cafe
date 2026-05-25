import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { format } from 'date-fns';

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const { token } = useAuth();

  const fetchOrders = () => {
    axios.get('/api/orders', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setOrders(res.data));
  };

  useEffect(fetchOrders, [token]);

  const updateStatus = (id: number, field: string, value: string) => {
    axios.patch(`/api/orders/${id}`, { [field]: value }, { headers: { Authorization: `Bearer ${token}` } })
      .then(fetchOrders);
  };

  return (
    <div className="space-y-10">
      <h2 className="text-3xl font-serif font-bold">Order Management</h2>

      <div className="bg-white rounded-3xl border border-stone-100 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Order ID</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Customer</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Items</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Type</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Amount</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Payment</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Status</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {orders.map(order => (
              <tr key={order.id} className="hover:bg-stone-50/50 transition-colors">
                <td className="px-6 py-4 font-bold text-stone-900">#{order.id}</td>
                <td className="px-6 py-4 text-stone-700">{order.user_name}</td>
                <td className="px-6 py-4 text-stone-500 text-xs max-w-xs truncate" title={order.items_summary}>{order.items_summary}</td>
                <td className="px-6 py-4 text-stone-500">{order.order_type}</td>
                <td className="px-6 py-4 font-bold text-stone-900">₹{order.total_amount.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <select 
                    value={order.payment_status} 
                    onChange={(e) => updateStatus(order.id, 'payment_status', e.target.value)}
                    className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border-none focus:ring-2 focus:ring-pink-500 cursor-pointer ${
                      order.payment_status === 'Completed' ? 'bg-pink-50 text-pink-700' : 
                      order.payment_status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'
                    }`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Completed">Completed</option>
                    <option value="Canceled">Cancelled</option>
                  </select>
                </td>
                <td className="px-6 py-4">
                  <select 
                    value={order.order_status} 
                    onChange={(e) => updateStatus(order.id, 'order_status', e.target.value)}
                    className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full border-none focus:ring-2 focus:ring-pink-500 cursor-pointer ${
                      order.order_status === 'Completed' ? 'bg-pink-50 text-pink-700' : 
                      order.order_status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'
                    }`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Preparing">Preparing</option>
                    <option value="Ready">Ready</option>
                    <option value="Completed">Completed</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-stone-400 text-xs">
                  {format(new Date(order.created_at), 'MMM d, HH:mm')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
