"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: "📊", color: "bg-indigo-100 text-indigo-600" },
  { name: "Products", href: "/products", icon: "📦", color: "bg-pink-100 text-pink-600" },
  { name: "Suppliers", href: "/suppliers", icon: "🏭", color: "bg-indigo-100 text-indigo-600" },
  { name: "Customers", href: "/customers", icon: "👥", color: "bg-blue-100 text-blue-600" },
  { name: "Sales", href: "/sales", icon: "💰", color: "bg-cyan-100 text-cyan-600" },
  { name: "Purchases", href: "/purchases", icon: "🛒", color: "bg-orange-100 text-orange-600" },
  { name: "Inventory", href: "/inventory", icon: "📋", color: "bg-teal-100 text-teal-600" },
  { name: "Brands", href: "/brands", icon: "🏷️", color: "bg-amber-100 text-amber-600" },
  { name: "Categories", href: "/categories", icon: "🏷️", color: "bg-purple-100 text-purple-600" },
  { name: "About", href: "/about", icon: "ℹ️", color: "bg-gray-100 text-gray-600" },
  { name: "Contact", href: "/contact", icon: "📞", color: "bg-emerald-100 text-emerald-600" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  const handleSignOut = () => {
    router.push("/");
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transition-all duration-300 shadow-xl">
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-100 bg-gradient-to-b from-white to-gray-50">
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white text-lg font-bold shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform duration-300">
            K
          </span>
          <span className={collapsed ? "hidden" : "font-bold text-lg text-gray-900"}>
            Khan Electronics
          </span>
        </Link>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors"
        >
          {collapsed ? "◀" : "▶"}
        </button>
      </div>

      <nav className="p-3 space-y-0.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100"
                  : "text-gray-600 hover:bg-gray-50 hover:text-indigo-600"
              }`}
            >
              <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.color}`}>
                {item.icon}
              </span>
              <span className={collapsed ? "hidden" : "block"}>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto p-4 border-t border-gray-100">
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-800 transition-all duration-200"
        >
          <span className="w-8 h-8 rounded-lg flex items-center justify-center bg-red-50 text-red-600">
            🚪
          </span>
          <span className={collapsed ? "hidden" : "block"}>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
