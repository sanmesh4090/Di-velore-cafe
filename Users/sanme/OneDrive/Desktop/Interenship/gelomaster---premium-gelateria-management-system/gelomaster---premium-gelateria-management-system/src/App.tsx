import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import { ShoppingCart, User, LogOut, LayoutDashboard, Menu as MenuIcon, History, PieChart, ReceiptText } from 'lucide-react';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Connect from './pages/Connect';
import AdminDashboard from './pages/admin/AdminDashboard';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cart } = useCart();

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-serif italic font-bold text-pink-600">Di_Velore</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-pink-600 transition-colors">Home</Link>
            <Link to="/menu" className="text-gray-600 hover:text-pink-600 transition-colors">Menu</Link>
            <Link to="/connect" className="text-gray-600 hover:text-pink-600 transition-colors">Connect</Link>
            {user ? (
              <>
                {isAdmin ? (
                  <Link to="/admin" className="flex items-center space-x-1 text-pink-600 font-medium">
                    <LayoutDashboard size={18} />
                    <span>Dashboard</span>
                  </Link>
                ) : (
                  <Link to="/cart" className="relative text-gray-600 hover:text-pink-600 transition-colors">
                    <ShoppingCart size={22} />
                    {cart.length > 0 && (
                      <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        {cart.length}
                      </span>
                    )}
                  </Link>
                )}
                <div className="flex items-center space-x-4 pl-4 border-l border-gray-200">
                  <span className="text-sm text-gray-500">Hi, {user.name}</span>
                  <button onClick={logout} className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer">
                    <LogOut size={18} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-600 hover:text-pink-600 font-medium">Login</Link>
                <Link to="/register" className="bg-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-pink-700 transition-colors">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

const ProtectedRoute = ({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) => {
  const { token, isAdmin } = useAuth();
  if (!token) return <Navigate to="/login" />;
  if (adminOnly && !isAdmin) return <Navigate to="/" />;
  return <>{children}</>;
};

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-stone-50 font-sans text-gray-900">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/connect" element={<Connect />} />
                <Route 
                  path="/admin/*" 
                  element={
                    <ProtectedRoute adminOnly>
                      <AdminDashboard />
                    </ProtectedRoute>
                  } 
                />
              </Routes>
            </main>
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
