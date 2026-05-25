import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { 
  BarChart3, 
  IceCream, 
  ClipboardList, 
  Wallet, 
  FileText, 
  TrendingUp,
  Download,
  Plus,
  Trash2,
  Edit,
  Filter,
  Calendar
} from 'lucide-react';
import { format } from 'date-fns';

// --- SUB-PAGES ---
import Overview from './Overview';
import MenuManagement from './MenuManagement';
import Orders from './Orders';
import Expenses from './Expenses';
import Reports from './Reports';
import Analytics from './Analytics';

const SidebarItem = ({ to, icon: Icon, label, active }: { to: string, icon: any, label: string, active: boolean }) => (
  <Link 
    to={to} 
    className={`flex items-center space-x-3 px-6 py-4 transition-all border-r-4 ${active ? 'bg-pink-50 text-pink-700 border-pink-500 font-bold' : 'text-stone-500 border-transparent hover:bg-stone-50'}`}
  >
    <Icon size={20} />
    <span className="text-sm uppercase tracking-wider">{label}</span>
  </Link>
);

export default function AdminDashboard() {
  const location = useLocation();
  const { token } = useAuth();

  return (
    <div className="flex min-h-[calc(100vh-64px)] bg-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-stone-100 flex-shrink-0">
        <div className="py-8">
          <SidebarItem to="/admin" icon={BarChart3} label="Overview" active={location.pathname === '/admin' || location.pathname === '/admin/'} />
          <SidebarItem to="/admin/menu" icon={IceCream} label="Menu" active={location.pathname === '/admin/menu'} />
          <SidebarItem to="/admin/orders" icon={ClipboardList} label="Orders" active={location.pathname === '/admin/orders'} />
          <SidebarItem to="/admin/expenses" icon={Wallet} label="Expenses" active={location.pathname === '/admin/expenses'} />
          <SidebarItem to="/admin/reports" icon={FileText} label="Reports" active={location.pathname === '/admin/reports'} />
          <SidebarItem to="/admin/analytics" icon={TrendingUp} label="Analytics" active={location.pathname === '/admin/analytics'} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-stone-50/50 p-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/menu" element={<MenuManagement />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
