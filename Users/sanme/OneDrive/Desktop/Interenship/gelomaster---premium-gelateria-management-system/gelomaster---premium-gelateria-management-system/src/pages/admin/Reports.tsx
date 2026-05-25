import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Download, FileText } from 'lucide-react';

export default function Reports() {
  const [type, setType] = useState('Daily');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const { token } = useAuth();

  const generateReport = async () => {
    try {
      const response = await axios.get('/api/reports/generate', {
        params: { type, startDate, endDate },
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `Report_${type}_${new Date().toISOString()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Failed to generate report');
    }
  };

  return (
    <div className="space-y-10">
      <h2 className="text-3xl font-serif font-bold">Report Generation</h2>

      <div className="bg-white p-10 rounded-3xl border border-stone-100 shadow-sm max-w-2xl">
        <div className="space-y-8">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Report Type</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {['Daily', 'Weekly', 'Monthly', 'Yearly', 'Custom'].map(t => (
                <button 
                  key={t}
                  onClick={() => setType(t)}
                  className={`px-4 py-3 rounded-2xl border-2 font-bold text-sm transition-all cursor-pointer ${type === t ? 'border-pink-500 bg-pink-50 text-pink-700' : 'border-stone-100 text-stone-500 hover:border-stone-200'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {type === 'Custom' && (
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Start Date</label>
                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full p-3 border border-stone-100 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">End Date</label>
                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full p-3 border border-stone-100 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none" />
              </div>
            </div>
          )}

          <div className="pt-6 border-t border-stone-100">
            <button 
              onClick={generateReport}
              className="w-full bg-stone-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-3 hover:bg-pink-600 transition-all cursor-pointer shadow-lg shadow-stone-900/10"
            >
              <Download size={20} />
              <span>Generate & Download PDF</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-stone-100 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-100">
            <tr>
              <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-stone-500">Report History</th>
              <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            <tr>
              <td className="px-8 py-5 text-stone-400 italic">No recent reports generated.</td>
              <td className="px-8 py-5 text-right">-</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
