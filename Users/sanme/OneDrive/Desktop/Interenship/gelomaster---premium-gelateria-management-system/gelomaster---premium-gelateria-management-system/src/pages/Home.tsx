import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, ShieldCheck, Instagram, MessageCircle, MapPin } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-stone-900">
        <img 
          src="https://i.pinimg.com/1200x/9b/30/32/9b3032093580d3d41c5fe227733aebde.jpg" 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          alt="Gelato Hero"
          referrerPolicy="no-referrer"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="inline-block bg-pink-500/20 backdrop-blur-sm border border-pink-500/30 px-4 py-1 rounded-full text-pink-200 text-xs font-bold uppercase tracking-widest mb-6">
            Premium Artisanal Gelato
          </div>
          <h1 className="text-6xl md:text-8xl font-serif italic font-bold leading-tight mb-6">
            Di Valore Gelateria!
          </h1>
          <p className="text-xl text-stone-200 max-w-xl mb-10 leading-relaxed">
            Experience the finest Italian gelato crafted with passion, tradition, and a touch of pink perfection.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/menu" className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full font-bold flex items-center space-x-2 transition-all transform hover:scale-105 shadow-lg shadow-pink-500/20">
              <span>Explore Flavors</span>
              <ArrowRight size={20} />
            </Link>
            <div className="flex items-center space-x-3 ml-4">
              <a href="https://www.instagram.com/di_valore_gelateria/" target="_blank" rel="noreferrer" className="w-12 h-12 bg-white/10 hover:bg-pink-500 rounded-full flex items-center justify-center transition-all border border-white/20">
                <Instagram size={20} />
              </a>
              <a href="https://wa.me/9545286794" target="_blank" rel="noreferrer" className="w-12 h-12 bg-white/10 hover:bg-green-500 rounded-full flex items-center justify-center transition-all border border-white/20">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Social & Map Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-serif font-bold text-stone-900">Visit Our Hevean Of Gelato!</h2>
              <p className="text-stone-500 text-lg">
                Located in the heart of the city, our flagship store is a haven for gelato lovers. Come experience the magic in person!
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Location</h4>
                    <p className="text-stone-500 text-sm">Malhar Tower, Opp Vishveshwaraiya Hall, Tarabai Park, Kolhapur 416003</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Opening Hours</h4>
                    <p className="text-stone-500 text-sm">Mon - Sun: 10:00 AM - 11:00 PM</p>
                  </div>
                </div>
              </div>
              <div className="pt-6">
                <Link to="/connect" className="text-pink-600 font-bold flex items-center space-x-2 hover:underline">
                  <span>Get Directions & Contact Us</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="h-[400px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.3017786774544!2d74.23956297367177!3d16.711787721919066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1016592288b71%3A0x72eee03fe5c1fe28!2sDi%20Valore%20Gelateria!5e0!3m2!1sen!2sin!4v1772257616712!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                title="Google Maps"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Star size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold">Premium Quality</h3>
              <p className="text-gray-500">We use only the highest grade ingredients sourced directly from local farmers and Italian artisans.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold">Fresh Daily</h3>
              <p className="text-gray-500">Our gelato is churned fresh every single morning to ensure the smoothest texture and vibrant flavor.</p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold">Safe & Secure</h3>
              <p className="text-gray-500">Modern management system with secure payments and real-time order tracking for your peace of mind.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
