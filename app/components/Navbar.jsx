"use client";

import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Sales", href: "/sales" },
  { name: "Purchases", href: "/purchases" },
  { name: "Suppliers", href: "/suppliers" },
  { name: "Customers", href: "/customers" },
  { name: "Categories", href: "/categories" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-backdrop">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-gray-900">
            <span className="text-indigo-600"></span>khan Electronics
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-indigo-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors">
              About
            </Link>
            <Link href="/products" className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors">
              Get Started
            </Link>
            <button className="text-sm font-medium text-red-600 hover:text-red-800 hover:underline transition-colors">
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
