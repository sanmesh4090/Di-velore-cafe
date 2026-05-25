import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { Plus, Minus, ShoppingBag, CheckCircle, XCircle } from 'lucide-react';

export default function Menu() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    axios.get('/api/menu')
      .then(res => setItems(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-20 text-center">Loading our delicious menu...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-serif font-bold text-stone-900">Our Menu</h2>
          <p className="text-stone-500 mt-2">Handcrafted flavors for every palate.</p>
        </div>
        <div className="flex space-x-2">
          {['Classic', 'Premium', 'Seasonal'].map(cat => (
            <span key={cat} className="px-4 py-1 bg-pink-50 text-pink-600 rounded-full text-sm font-medium">
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {items.map(item => (
          <div key={item.id} className="bg-white rounded-3xl overflow-hidden border border-stone-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="relative h-64 overflow-hidden">
              <img 
                src={item.image_url || undefined} 
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-pink-800">
                  {item.category}
                </span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-stone-900">{item.name}</h3>
                <span className="text-pink-600 font-bold">₹{item.price.toFixed(2)}</span>
              </div>
              <p className="text-stone-500 text-sm mb-6 line-clamp-2">{item.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                  {item.is_available ? (
                    <span className="flex items-center text-pink-600 text-xs font-bold">
                      <CheckCircle size={14} className="mr-1" /> In Stock
                    </span>
                  ) : (
                    <span className="flex items-center text-red-400 text-xs font-bold">
                      <XCircle size={14} className="mr-1" /> Out of Stock
                    </span>
                  )}
                </div>
                <button 
                  onClick={() => addToCart(item)}
                  disabled={!item.is_available}
                  className="bg-stone-900 text-white p-3 rounded-2xl hover:bg-pink-600 disabled:bg-stone-200 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ShoppingBag size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
