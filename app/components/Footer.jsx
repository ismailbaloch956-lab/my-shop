"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [year, setYear] = useState(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-gray-100 bg-gradient-to-b from-white to-gray-50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-gray-900 mb-4">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-indigo-200">
                K
              </span>
              Khan Electronics
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-md">
              Your trusted partner for quality electronics and accessories. We bring you the best products at competitive prices.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link href="/products" className="hover:text-indigo-600 transition-colors">Products</Link></li>
              <li><Link href="/about" className="hover:text-indigo-600 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-indigo-600 transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>📧 info@khanelectronics.com</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>📍 123 Tech Street, NY</li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-200 text-center text-sm text-gray-400">
          {year !== null ? `© ${year} Khan Electronics.` : "© Khan Electronics."} All rights reserved.
        </div>
      </div>
    </footer>
  );
}
