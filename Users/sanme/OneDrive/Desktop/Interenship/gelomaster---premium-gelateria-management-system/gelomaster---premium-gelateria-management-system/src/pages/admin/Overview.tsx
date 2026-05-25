import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

export default function Overview() {
  const [stats, setStats] = useState<any>(null);
  const { token } = useAuth();

  useEffect(() => {
    axios.get('/api/analytics/overview', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setStats(res.data));
  }, [token]);

  if (!stats) return <div>Loading statistics...</div>;

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif font-bold">Dashboard Overview</h2>
      </div>

      <div className="bg-white rounded-3xl border border-stone-100 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-100">
            <tr>
              <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-stone-500">Metric</th>
              <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {[
              { label: 'Total Orders', value: stats.totalOrders, prefix: '' },
              { label: 'Daily Sales', value: stats.dailySales, prefix: '₹' },
              { label: 'Weekly Sales', value: stats.weeklySales, prefix: '₹' },
              { label: 'Monthly Sales', value: stats.monthlySales, prefix: '₹' },
              { label: 'Yearly Sales', value: stats.yearlySales, prefix: '₹' },
              { label: 'Total Expenses', value: stats.totalExpenses, prefix: '₹' },
              { label: 'Net Profit', value: stats.netProfit, prefix: '₹', highlight: true },
            ].map((row, idx) => (
              <tr key={idx} className={row.highlight ? 'bg-pink-50/50' : ''}>
                <td className="px-8 py-5 font-medium text-stone-700">{row.label}</td>
                <td className={`px-8 py-5 text-right font-bold text-lg ${row.highlight ? 'text-pink-700' : 'text-stone-900'}`}>
                  {row.prefix}{typeof row.value === 'number' ? row.value.toFixed(2) : row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
