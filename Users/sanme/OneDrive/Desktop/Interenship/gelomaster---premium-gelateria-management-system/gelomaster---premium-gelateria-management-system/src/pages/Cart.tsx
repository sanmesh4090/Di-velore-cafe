import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, CreditCard, Wallet, Truck, Utensils, ShoppingBag, ReceiptText } from 'lucide-react';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, total, clearCart } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [orderType, setOrderType] = useState('Dine-In');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!token) {
      alert('Please login to place an order');
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      await axios.post('/api/orders', {
        order_type: orderType,
        payment_method: paymentMethod,
        items: cart
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Order placed successfully!');
      clearCart();
      navigate('/');
    } catch (err) {
      alert('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={48} className="text-stone-300" />
        </div>
        <h2 className="text-3xl font-serif font-bold mb-4">Your cart is empty</h2>
        <p className="text-stone-500 mb-8">Looks like you haven't added any gelato yet.</p>
        <button onClick={() => navigate('/menu')} className="bg-pink-600 text-white px-8 py-3 rounded-full font-bold hover:bg-pink-700 transition-colors cursor-pointer">
          Go to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-4xl font-serif font-bold mb-12">Your Cart</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-stone-100 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-stone-50 border-b border-stone-100">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Item</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Price</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500">Quantity</th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-stone-500 text-right">Subtotal</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {cart.map(item => (
                  <tr key={item.id}>
                    <td className="px-6 py-6 font-bold text-stone-900">{item.name}</td>
                    <td className="px-6 py-6 text-stone-500">₹{item.price.toFixed(2)}</td>
                    <td className="px-6 py-6">
                      <div className="flex items-center space-x-3">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:text-pink-600 cursor-pointer"><Minus size={16} /></button>
                        <span className="w-8 text-center font-bold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:text-pink-600 cursor-pointer"><Plus size={16} /></button>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-right font-bold text-stone-900">₹{(item.price * item.quantity).toFixed(2)}</td>
                    <td className="px-6 py-6 text-right">
                      <button onClick={() => removeFromCart(item.id)} className="text-stone-300 hover:text-red-500 cursor-pointer"><Trash2 size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-stone-100 shadow-sm space-y-8">
            <div>
              <h3 className="text-lg font-bold mb-4">Order Type</h3>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setOrderType('Dine-In')}
                  className={`flex flex-col items-center p-4 rounded-2xl border-2 transition-all cursor-pointer ${orderType === 'Dine-In' ? 'border-pink-500 bg-pink-50 text-pink-700' : 'border-stone-100 text-stone-500'}`}
                >
                  <Utensils size={24} className="mb-2" />
                  <span className="text-sm font-bold">Dine-In</span>
                </button>
                <button 
                  onClick={() => setOrderType('Takeaway')}
                  className={`flex flex-col items-center p-4 rounded-2xl border-2 transition-all cursor-pointer ${orderType === 'Takeaway' ? 'border-pink-500 bg-pink-50 text-pink-700' : 'border-stone-100 text-stone-500'}`}
                >
                  <Truck size={24} className="mb-2" />
                  <span className="text-sm font-bold">Takeaway</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4">Payment Method</h3>
              <div className="space-y-3">
                {[
                  { id: 'Google Pay', icon: <CreditCard size={18} /> },
                  { id: 'Paytm', icon: <Wallet size={18} /> },
                  { id: 'Cash on Delivery', icon: <ReceiptText size={18} /> }
                ].map(method => (
                  <button 
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition-all cursor-pointer ${paymentMethod === method.id ? 'border-pink-500 bg-pink-50 text-pink-700' : 'border-stone-100 text-stone-500'}`}
                  >
                    <div className="flex items-center space-x-3">
                      {method.icon}
                      <span className="text-sm font-bold">{method.id}</span>
                    </div>
                    {paymentMethod === method.id && <div className="w-2 h-2 bg-pink-500 rounded-full" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-stone-100">
              <div className="flex justify-between items-center mb-6">
                <span className="text-stone-500 font-medium">Total Amount</span>
                <span className="text-3xl font-serif font-bold text-stone-900">₹{total.toFixed(2)}</span>
              </div>
              <button 
                onClick={handleCheckout}
                disabled={loading}
                className="w-full bg-pink-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-pink-700 disabled:bg-stone-200 transition-all shadow-lg shadow-pink-100 cursor-pointer"
              >
                {loading ? 'Processing...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
