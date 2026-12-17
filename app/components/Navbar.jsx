"use client";

import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Sales", href: "/sales" },
  { name: "Purchases", href: "/purchases" },
  { name: "Suppliers", href: "/suppliers" },
  { name: "Customers", href: "/customers" },
  { name: "Brands", href: "/brands" },
  { name: "Categories", href: "/categories" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/50 bg-white/70 backdrop-blur-xl shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-gray-900 group">
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-lg font-bold shadow-xl shadow-indigo-200 group-hover:scale-110 transition-transform duration-300">
              K
            </span>
            <span className="hidden sm:block">Khan Electronics</span>
          </Link>
          <div className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-500">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-4 py-2 rounded-xl text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-700 font-medium hover:bg-indigo-600 hover:text-white hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300">
              <span className="text-sm">📊</span>
              Dashboard
            </Link>
            <Link href="/products" className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl text-sm font-bold shadow-lg shadow-indigo-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300">
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
