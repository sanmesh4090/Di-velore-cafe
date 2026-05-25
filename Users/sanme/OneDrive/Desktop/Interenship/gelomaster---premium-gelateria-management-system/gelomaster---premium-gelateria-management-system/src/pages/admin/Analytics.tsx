import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { TrendingUp, TrendingDown, Minus, Download } from 'lucide-react';

export default function Analytics() {
  const [data, setData] = useState<any>(null);
  const [downloading, setDownloading] = useState(false);
  const { token } = useAuth();

  const downloadReport = async () => {
    setDownloading(true);
    try {
      const response = await axios.get('/api/reports/analytics', {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Analytics_Report_${Date.now()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Failed to download report');
    } finally {
      setDownloading(false);
    }
  };

  // Mock analytics data for tabular display as requested
  useEffect(() => {
    // In a real app, this would be a complex SQL query
    setData({
      difference: [
        { period: 'Today vs Yesterday', current: 450, previous: 380, diff: 70, growth: 18.4 },
        { period: 'This Week vs Last Week', current: 3200, previous: 2900, diff: 300, growth: 10.3 },
        { period: 'This Month vs Last Month', current: 12500, previous: 13200, diff: -700, growth: -5.3 },
      ],
      forecast: [
        { target: 'Next Day Sales', predicted: 480, confidence: 'High', trend: 'Upward' },
        { target: 'Next Week Sales', predicted: 3400, confidence: 'Medium', trend: 'Stable' },
        { target: 'Next Month Sales', predicted: 14000, confidence: 'Medium', trend: 'Upward' },
      ],
      topFlavors: [
        { flavor: 'Sicilian Pistachio', orders: 145, revenue: 870, status: 'High Demand' },
        { flavor: 'Dark Chocolate', orders: 132, revenue: 726, status: 'Stable' },
        { flavor: 'Classic Vanilla', orders: 98, revenue: 441, status: 'Stable' },
      ]
    });
  }, []);

  if (!data) return <div>Analyzing historical data...</div>;

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif font-bold">Advanced Analytics</h2>
        <button 
          onClick={downloadReport}
          disabled={downloading}
          className="bg-pink-600 text-white px-6 py-2 rounded-full font-bold flex items-center space-x-2 hover:bg-pink-700 transition-all cursor-pointer shadow-lg shadow-pink-100 disabled:bg-stone-300"
        >
          <Download size={18} />
          <span>{downloading ? 'Generating...' : 'Download PDF Report'}</span>
        </button>
      </div>

      {/* Difference Reports */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">Difference Reports</h3>
        <div className="bg-white rounded-3xl border border-stone-100 overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-stone-50 border-b border-stone-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Comparison Period</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Current</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Previous</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Difference</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Growth %</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {data.difference.map((row: any, idx: number) => (
                <tr key={idx}>
                  <td className="px-6 py-4 font-medium text-stone-700">{row.period}</td>
                  <td className="px-6 py-4 text-right font-bold">₹{row.current}</td>
                  <td className="px-6 py-4 text-right text-stone-500">₹{row.previous}</td>
                  <td className={`px-6 py-4 text-right font-bold ${row.diff >= 0 ? 'text-pink-600' : 'text-red-500'}`}>
                    {row.diff >= 0 ? '+' : ''}{row.diff}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className={`inline-flex items-center space-x-1 font-bold ${row.growth >= 0 ? 'text-pink-600' : 'text-red-500'}`}>
                      {row.growth >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                      <span>{Math.abs(row.growth)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Forecast Reports */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">Forecast Reports</h3>
        <div className="bg-white rounded-3xl border border-stone-100 overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-stone-50 border-b border-stone-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Forecast Target</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Predicted Value</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Confidence</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {data.forecast.map((row: any, idx: number) => (
                <tr key={idx}>
                  <td className="px-6 py-4 font-medium text-stone-700">{row.target}</td>
                  <td className="px-6 py-4 text-right font-bold text-pink-600">₹{row.predicted}</td>
                  <td className="px-6 py-4 text-right">
                    <span className="px-2 py-1 bg-stone-100 text-stone-600 rounded text-[10px] font-bold uppercase">{row.confidence}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-stone-500 flex items-center justify-end space-x-1">
                      {row.trend === 'Upward' ? <TrendingUp size={14} className="text-pink-500" /> : <Minus size={14} />}
                      <span>{row.trend}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* Top Flavors Report */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">Top Performing Flavours</h3>
        <div className="bg-white rounded-3xl border border-stone-100 overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead className="bg-stone-50 border-b border-stone-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Flavour</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Orders</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Revenue</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {data.topFlavors.map((row: any, idx: number) => (
                <tr key={idx}>
                  <td className="px-6 py-4 font-bold text-stone-900">{row.flavor}</td>
                  <td className="px-6 py-4 text-right text-stone-600 font-medium">{row.orders}</td>
                  <td className="px-6 py-4 text-right font-bold text-stone-900">₹{row.revenue}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      row.status === 'High Demand' ? 'bg-pink-100 text-pink-700' : 'bg-stone-100 text-stone-600'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
