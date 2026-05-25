import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Plus, Trash2 } from 'lucide-react';
import { format } from 'date-fns';

export default function Expenses() {
  const [expenses, setExpenses] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const { token } = useAuth();

  const fetchExpenses = () => {
    axios.get('/api/expenses', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setExpenses(res.data));
  };

  useEffect(fetchExpenses, [token]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());
    axios.post('/api/expenses', data, { headers: { Authorization: `Bearer ${token}` } })
      .then(() => {
        setShowForm(false);
        fetchExpenses();
      });
  };

  const handleDelete = async (id: number) => {
    console.log('handleDelete called with id:', id);
    if (!id) {
      console.error('No ID provided to handleDelete');
      return;
    }
    if (window.confirm('Delete this expense record?')) {
      try {
        console.log('Sending DELETE request for id:', id);
        const res = await axios.delete(`/api/expenses/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        console.log('Delete response:', res.data);
        fetchExpenses();
      } catch (err: any) {
        console.error('Delete error details:', err.response || err);
        const msg = err.response?.data?.error || 'Failed to delete expense.';
        alert(msg);
      }
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif font-bold">Expense Management</h2>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="bg-pink-600 text-white px-6 py-2 rounded-full font-bold flex items-center space-x-2 hover:bg-pink-700 transition-colors cursor-pointer shadow-lg shadow-pink-100"
        >
          <Plus size={18} />
          <span>Add Expense</span>
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-8 rounded-3xl border border-pink-100 shadow-xl shadow-pink-50 mb-10">
          <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold uppercase text-stone-400">Description</label>
              <input name="description" placeholder="e.g. Fresh Strawberries" className="w-full p-3 border border-stone-100 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none" required />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-stone-400">Amount (₹)</label>
              <input name="amount" type="number" step="0.01" placeholder="0.00" className="w-full p-3 border border-stone-100 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none" required />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-stone-400">Date</label>
              <input name="expense_date" type="date" className="w-full p-3 border border-stone-100 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none" required />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-stone-400">Category</label>
              <select name="category" className="w-full p-3 border border-stone-100 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none">
                <option value="Ingredients">Ingredients</option>
                <option value="Utilities">Utilities</option>
                <option value="Rent">Rent</option>
                <option value="Salaries">Salaries</option>
                <option value="Marketing">Marketing</option>
              </select>
            </div>
            <div className="md:col-span-4 flex justify-end space-x-4 pt-4">
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2 text-stone-400 font-bold hover:text-stone-600 cursor-pointer">Cancel</button>
              <button type="submit" className="bg-pink-600 text-white px-8 py-2 rounded-xl font-bold hover:bg-pink-700 cursor-pointer shadow-lg shadow-pink-100">Save Expense</button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-stone-100 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-100">
            <tr>
              <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-stone-500">Description</th>
              <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-stone-500">Category</th>
              <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-stone-500">Date</th>
              <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Amount</th>
              <th className="px-6 py-5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {expenses.map(exp => (
              <tr key={exp.id} className="hover:bg-pink-50/30 transition-colors group">
                <td className="px-6 py-5 font-bold text-stone-900">{exp.description}</td>
                <td className="px-6 py-5">
                  <span className="px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-[10px] font-bold uppercase tracking-wider">{exp.category}</span>
                </td>
                <td className="px-6 py-5 text-stone-400 text-sm">{exp.expense_date}</td>
                <td className="px-6 py-5 text-right font-bold text-stone-900">₹{exp.amount.toFixed(2)}</td>
                <td className="px-6 py-5 text-right">
                  <button 
                    type="button" 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleDelete(exp.id);
                    }} 
                    className="p-2 text-stone-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                  >
                    <Trash2 size={18} className="pointer-events-none" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
