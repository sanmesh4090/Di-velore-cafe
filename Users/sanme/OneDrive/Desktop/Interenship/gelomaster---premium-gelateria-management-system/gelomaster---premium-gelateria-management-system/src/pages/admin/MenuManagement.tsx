import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Plus, Edit, Trash2, Check, X } from 'lucide-react';

export default function MenuManagement() {
  const [items, setItems] = useState<any[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const { token } = useAuth();

  const fetchItems = () => {
    axios.get('/api/menu').then(res => setItems(res.data));
  };

  useEffect(fetchItems, []);

  const handleDelete = async (id: number) => {
    console.log('handleDelete called with id:', id);
    if (!id) {
      console.error('No ID provided to handleDelete');
      return;
    }
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        console.log('Sending DELETE request for id:', id);
        const res = await axios.delete(`/api/menu/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        console.log('Delete response:', res.data);
        fetchItems();
      } catch (err: any) {
        console.error('Delete error details:', err.response || err);
        const msg = err.response?.data?.error || 'Failed to delete item.';
        alert(msg);
      }
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());
    
    // Ensure is_available is a number
    data.is_available = data.is_available === '1' ? '1' : '0';

    const request = editing?.id 
      ? axios.put(`/api/menu/${editing.id}`, data, { headers: { Authorization: `Bearer ${token}` } })
      : axios.post('/api/menu', data, { headers: { Authorization: `Bearer ${token}` } });

    request.then(() => {
      setEditing(null);
      fetchItems();
    }).catch(err => {
      alert('Failed to save item.');
      console.error(err);
    });
  };

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif font-bold">Menu Management</h2>
        <button 
          onClick={() => setEditing({ is_available: 1 })} 
          className="bg-pink-600 text-white px-6 py-2 rounded-full font-bold flex items-center space-x-2 hover:bg-pink-700 transition-colors cursor-pointer shadow-lg shadow-pink-100"
        >
          <Plus size={18} />
          <span>Add New Flavor</span>
        </button>
      </div>

      {editing && (
        <div className="bg-white p-8 rounded-3xl border border-pink-100 shadow-xl shadow-pink-50 mb-10">
          <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-stone-400">Flavor Name</label>
              <input name="name" defaultValue={editing.name} placeholder="e.g. Sicilian Pistachio" className="w-full p-3 border border-stone-100 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none" required />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-stone-400">Category</label>
              <select name="category" defaultValue={editing.category || 'Classic'} className="w-full p-3 border border-stone-100 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none">
                <option value="Classic">Classic</option>
                <option value="Premium">Premium</option>
                <option value="Seasonal">Seasonal</option>
                <option value="Signature Gelato">Signature Gelato</option>
                <option value="OG di valore">OG Di Valore</option>
                <option value="Nuts & Special">Nuts & Special</option>
                <option value="Indulge">Indulge</option>
                <option value="Parfait Tubs">Parfait Tubs</option>
                 <option value="Glass Sundae's">Glass Sundae's</option>
                 <option value="Drinks">Drinks</option>
                 <option value="Boba">Boba</option>
                 <option value="Bomboloni/Donuts">Bomboloni/Donuts</option>
                  <option value="Waffle & Pancakes">Waffle & Pancakes</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-stone-400">Price (₹)</label>
              <input name="price" type="number" step="0.01" defaultValue={editing.price} placeholder="0.00" className="w-full p-3 border border-stone-100 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none" required />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-xs font-bold uppercase text-stone-400">Image URL</label>
              <input name="image_url" defaultValue={editing.image_url} placeholder="https://..." className="w-full p-3 border border-stone-100 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-stone-400">Availability</label>
              <div className="flex bg-stone-50 p-1 rounded-xl border border-stone-100">
                <label className={`flex-1 text-center py-2 rounded-lg cursor-pointer text-xs font-bold transition-all ${editing.is_available == 1 ? 'bg-white text-pink-600 shadow-sm' : 'text-stone-400'}`}>
                  <input type="radio" name="is_available" value="1" defaultChecked={editing.is_available == 1} className="hidden" onChange={() => setEditing({...editing, is_available: 1})} />
                  In Stock
                </label>
                <label className={`flex-1 text-center py-2 rounded-lg cursor-pointer text-xs font-bold transition-all ${editing.is_available == 0 ? 'bg-white text-red-500 shadow-sm' : 'text-stone-400'}`}>
                  <input type="radio" name="is_available" value="0" defaultChecked={editing.is_available == 0} className="hidden" onChange={() => setEditing({...editing, is_available: 0})} />
                  Out of Stock
                </label>
              </div>
            </div>
            <div className="space-y-2 md:col-span-3">
              <label className="text-xs font-bold uppercase text-stone-400">Description</label>
              <textarea name="description" defaultValue={editing.description} placeholder="Describe the flavor profile..." className="w-full p-3 border border-stone-100 rounded-xl focus:ring-2 focus:ring-pink-500 outline-none" rows={2} />
            </div>
            <div className="md:col-span-3 flex justify-end space-x-4 pt-4">
              <button type="button" onClick={() => setEditing(null)} className="px-6 py-2 text-stone-400 font-bold hover:text-stone-600 cursor-pointer">Cancel</button>
              <button type="submit" className="bg-pink-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-pink-700 transition-all cursor-pointer shadow-lg shadow-pink-100">
                {editing.id ? 'Update Flavor' : 'Create Flavor'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-stone-100 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-stone-50 border-b border-stone-100">
            <tr>
              <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-stone-500">Flavor</th>
              <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-stone-500">Category</th>
              <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-stone-500">Price</th>
              <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-stone-500">Status</th>
              <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {items.map(item => (
              <tr key={item.id} className="hover:bg-pink-50/30 transition-colors group">
                <td className="px-6 py-5">
                  <div className="flex items-center space-x-3">
                    <img src={item.image_url || undefined} className="w-10 h-10 rounded-lg object-cover" alt="" />
                    <span className="font-bold text-stone-900">{item.name}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-[10px] font-bold uppercase tracking-wider">{item.category}</span>
                </td>
                <td className="px-6 py-5 text-stone-900 font-bold">₹{item.price.toFixed(2)}</td>
                <td className="px-6 py-5">
                  {item.is_available ? (
                    <span className="inline-flex items-center px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      <Check size={12} className="mr-1" /> In Stock
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-3 py-1 bg-red-50 text-red-700 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      <X size={12} className="mr-1" /> Out of Stock
                    </span>
                  )}
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex justify-end space-x-2">
                    <button 
                      type="button" 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setEditing(item);
                      }} 
                      className="p-2 text-stone-500 hover:text-pink-600 hover:bg-pink-50 rounded-lg transition-all cursor-pointer"
                    >
                      <Edit size={18} className="pointer-events-none" />
                    </button>
                    <button 
                      type="button" 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleDelete(item.id);
                      }} 
                      className="p-2 text-stone-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                    >
                      <Trash2 size={18} className="pointer-events-none" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
