"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: "📊" },
  { name: "Products", href: "/products", icon: "📦" },
  { name: "Suppliers", href: "/suppliers", icon: "🏭" },
  { name: "Customers", href: "/customers", icon: "👥" },
  { name: "Sales", href: "/sales", icon: "💰" },
  { name: "Purchases", href: "/purchases", icon: "🛒" },
  { name: "Inventory", href: "/inventory", icon: "📋" },
  { name: "Brands", href: "/brands", icon: "🏷️" },
  { name: "About", href: "/about", icon: "ℹ️" },
  { name: "Contact", href: "/contact", icon: "📞" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  const handleSignOut = () => {
    router.push("/");
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transition-all duration-300">
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="text-indigo-600 font-bold text-xl"></span>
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

      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-700 hover:bg-gray-50 hover:text-indigo-600"
              }`}
            >
              <span className="w-5 text-center">{item.icon}</span>
              <span className={collapsed ? "hidden" : "block"}>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto p-4 border-t border-gray-200">
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-800 transition-colors"
        >
          <span className="w-5 text-center">🚪</span>
          <span className={collapsed ? "hidden" : "block"}>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
