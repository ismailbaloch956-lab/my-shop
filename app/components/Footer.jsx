"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [year, setYear] = useState(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-white/50 bg-gradient-to-b from-white to-gray-50 mt-auto relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-32 h-32 bg-indigo-100 rounded-full blur-3xl -mt-12 -ml-16 opacity-50" />
      <div className="absolute top-0 right-1/4 w-32 h-32 bg-purple-100 rounded-full blur-3xl -mt-12 -mr-16 opacity-50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-gray-900 mb-6 group">
              <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-lg font-bold shadow-xl shadow-indigo-200 group-hover:scale-110 transition-transform duration-300">
                K
              </span>
              Khan Electronics
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-md mb-6">
              Your trusted partner for quality electronics and accessories. We bring you the best products at competitive prices with exceptional service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-300 transition-all duration-300">
                📘
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-300 transition-all duration-300">
                📸
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-300 transition-all duration-300">
                🐦
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <span>🛒</span> Shop
            </h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link href="/products" className="hover:text-indigo-600 hover:pl-1 transition-all duration-200">Products</Link></li>
              <li><Link href="/sales" className="hover:text-indigo-600 hover:pl-1 transition-all duration-200">Sales</Link></li>
              <li><Link href="/purchases" className="hover:text-indigo-600 hover:pl-1 transition-all duration-200">Purchases</Link></li>
              <li><Link href="/inventory" className="hover:text-indigo-600 hover:pl-1 transition-all duration-200">Inventory</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <span>🏢</span> Company
            </h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link href="/about" className="hover:text-indigo-600 hover:pl-1 transition-all duration-200">About Us</Link></li>
              <li><Link href="/brands" className="hover:text-indigo-600 hover:pl-1 transition-all duration-200">Brands</Link></li>
              <li><Link href="/categories" className="hover:text-indigo-600 hover:pl-1 transition-all duration-200">Categories</Link></li>
              <li><Link href="/contact" className="hover:text-indigo-600 hover:pl-1 transition-all duration-200">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <span>📞</span> Contact
            </h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li className="flex items-center gap-2">📧 info@khanelectronics.com</li>
              <li className="flex items-center gap-2">📞 +1 (555) 123-4567</li>
              <li className="flex items-center gap-2">📍 123 Tech Street, NY</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>{year !== null ? `© ${year} Khan Electronics.` : "© Khan Electronics."} All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-400">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
