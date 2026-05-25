import React, { useState } from 'react';
import { MapPin, Phone, Mail, Instagram, MessageCircle, Send } from 'lucide-react';

export default function Connect() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">Connect With Us</h2>
        <p className="text-stone-500 max-w-2xl mx-auto">
          We'd love to hear from you! Whether you have feedback, a question, or just want to say hi, reach out to us.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-pink-50 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center mb-6">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">Our Address</h3>
              <p className="text-stone-500 text-sm leading-relaxed">
                Malhar Tower, Opp Vishveshwaraiya Hall, Tarabai Park, Kolhapur 416003!
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-pink-50 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center mb-6">
                <Phone size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">Phone</h3>
              <p className="text-stone-500 text-sm">9545286794</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-pink-50 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center mb-6">
                <Mail size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">Email</h3>
              <p className="text-stone-500 text-sm">divelore@gmail.com</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-pink-50 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center mb-6">
                <Instagram size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">Instagram</h3>
              <p className="text-stone-500 text-sm">@di_valore_gelateria</p>
            </div>
          </div>

          <div className="bg-stone-900 text-white p-10 rounded-3xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-serif italic mb-4">Join our community</h3>
              <p className="text-stone-400 mb-8">Follow us for daily flavor updates and special seasonal offers.</p>
              <div className="flex space-x-4">
                <a href="https://www.instagram.com/di_valore_gelateria/" target="_blank" rel="noreferrer" className="w-12 h-12 bg-white/10 hover:bg-pink-500 rounded-full flex items-center justify-center transition-all border border-white/20">
                                <Instagram size={20} />
                </a>
                 <a href="https://wa.me/9545286794" target="_blank" rel="noreferrer" className="w-12 h-12 bg-white/10 hover:bg-green-500 rounded-full flex items-center justify-center transition-all border border-white/20">
                                <MessageCircle size={20} />
                </a>
              </div>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-pink-500/20 rounded-full blur-3xl"></div>
          </div>
        </div>

        {/* Feedback Form */}
        <div className="bg-white p-10 rounded-3xl border border-stone-100 shadow-xl shadow-pink-50/50">
          <h3 className="text-2xl font-serif font-bold mb-8">Send us a scoop of thought!</h3>
          {submitted ? (
            <div className="bg-pink-50 text-pink-700 p-8 rounded-2xl text-center space-y-4">
              <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mx-auto">
                <Send size={24} />
              </div>
              <h4 className="text-xl font-bold">Thank you!</h4>
              <p>Your feedback has been received. We appreciate your input.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Name</label>
                  <input type="text" className="w-full p-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-pink-500 transition-all" placeholder="Your name" required />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Email</label>
                  <input type="email" className="w-full p-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-pink-500 transition-all" placeholder="Your email" required />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Subject</label>
                <select className="w-full p-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-pink-500 transition-all">
                  <option>General Inquiry</option>
                  <option>Feedback</option>
                  <option>Order Issue</option>
                  <option>Partnership</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Message</label>
                <textarea className="w-full p-4 bg-stone-50 border-none rounded-2xl focus:ring-2 focus:ring-pink-500 transition-all" rows={5} placeholder="Tell us what's on your mind..." required></textarea>
              </div>
              <button type="submit" className="w-full bg-pink-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-pink-700 transition-all shadow-lg shadow-pink-100">
                <span>Send Message</span>
                <Send size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
