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
<nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-xl">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-20">
      <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-gray-900">
        <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-indigo-200">
          K
        </span>
        <span className="hidden sm:block">Khan Electronics</span>
      </Link>
      <div className="hidden md:flex items-center gap-1 text-sm font-medium text-gray-600">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.href}
            className="px-3 py-2 rounded-lg hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
          >
            {link.name}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors hidden sm:block">
          Dashboard
        </Link>
        <Link href="/products" className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-medium hover:shadow-lg hover:shadow-indigo-200 hover:-translate-y-0.5 transition-all duration-200">
          Shop Now
        </Link>
      </div>
    </div>
  </div>
</nav>
  );
}
