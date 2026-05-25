import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { UserPlus, ArrowRight } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('/api/auth/register', { name, email, password });
      navigate('/login');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-stone-100 shadow-xl p-10">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-serif font-bold mb-2">Join Di Valore</h2>
          <p className="text-stone-500">Create your account to start ordering</p>
        </div>

        {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 font-medium">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Full Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              className="w-full p-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-pink-500 transition-all"
              placeholder="John Doe"
              required 
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Email Address</label>
            <input 
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              className="w-full p-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-pink-500 transition-all"
              placeholder="name@example.com"
              required 
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              className="w-full p-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-pink-500 transition-all"
              placeholder="••••••••"
              required 
            />
          </div>
          <button type="submit" className="w-full bg-pink-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-pink-700 transition-all shadow-lg shadow-pink-100 cursor-pointer">
            <span>Register</span>
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-stone-500">
          Already have an account? <Link to="/login" className="text-pink-600 font-bold">Login here</Link>
        </div>
      </div>
    </div>
  );
}
