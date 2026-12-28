"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Sidebar from "@/app/components/Sidebar";

const statCards = [
  { label: "Total Products", value: "products", href: "/products", icon: "📦", color: "from-indigo-500 to-purple-600", iconColor: "text-indigo-600" },
  { label: "Total Suppliers", value: "suppliers", href: "/suppliers", icon: "🏭", color: "from-pink-500 to-rose-500", iconColor: "text-pink-600" },
  { label: "Total Customers", value: "customers", href: "/customers", icon: "👥", color: "from-blue-500 to-cyan-500", iconColor: "text-blue-600" },
  { label: "Total Sales", value: "sales", href: "/sales", icon: "💰", color: "from-emerald-500 to-teal-500", iconColor: "text-emerald-600" },
  { label: "Total Purchases", value: "purchases", href: "/purchases", icon: "🛒", color: "from-orange-500 to-amber-500", iconColor: "text-orange-600" },
  { label: "Inventory Items", value: "products", href: "/inventory", icon: "📋", color: "from-teal-500 to-emerald-500", iconColor: "text-teal-600" },
];

const quickActions = [
  { name: "Products", href: "/products", icon: "📦", color: "text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200" },
  { name: "Suppliers", href: "/suppliers", icon: "🏭", color: "text-pink-600 hover:bg-pink-50 hover:border-pink-200" },
  { name: "Customers", href: "/customers", icon: "👥", color: "text-blue-600 hover:bg-blue-50 hover:border-blue-200" },
  { name: "Sales", href: "/sales", icon: "💰", color: "text-emerald-600 hover:bg-emerald-50 hover:border-emerald-200" },
  { name: "Purchases", href: "/purchases", icon: "🛒", color: "text-orange-600 hover:bg-orange-50 hover:border-orange-200" },
  { name: "Inventory", href: "/inventory", icon: "📋", color: "text-teal-600 hover:bg-teal-50 hover:border-teal-200" },
  { name: "Brands", href: "/brands", icon: "🏷️", color: "text-amber-600 hover:bg-amber-50 hover:border-amber-200" },
  { name: "Categories", href: "/categories", icon: "🏷️", color: "text-purple-600 hover:bg-purple-50 hover:border-purple-200" },
];

export default function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    suppliers: 0,
    customers: 0,
    purchases: 0,
    sales: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchStats = async () => {
      try {
        const [productsRes, suppliersRes, customersRes, purchasesRes, salesRes] = await Promise.all([
          fetch("/api/products"),
          fetch("/api/suppliers"),
          fetch("/api/customers"),
          fetch("/api/purchases"),
          fetch("/api/sales"),
        ]);

        const [productsData, suppliersData, customersData, purchasesData, salesData] = await Promise.all([
          productsRes.json(),
          suppliersRes.json(),
          customersRes.json(),
          purchasesRes.json(),
          salesRes.json(),
        ]);

        if (!mounted) return;

        setStats({
          products: productsData.success ? productsData.data.length : 0,
          suppliers: suppliersData.success ? suppliersData.data.length : 0,
          customers: customersData.success ? customersData.data.length : 0,
          purchases: purchasesData.success ? purchasesData.data.length : 0,
          sales: salesData.success ? salesData.data.length : 0,
        });
      } catch (error) {
        if (mounted) {
          console.error("Failed to fetch stats:", error);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchStats();
    return () => {
      mounted = false;
    };
  }, []);

  const exportReport = () => {
    const rows = [
      ["Khan Electronics Dashboard Report", ""],
      ["Generated", new Date().toLocaleString()],
      ["Metric", "Count"],
      ...statCards.map((card) => [card.label, stats[card.value]]),
    ];
    const csv = rows
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","))
      .join("\r\n");
    const file = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `khan-electronics-report-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl -top-40 -left-20 animate-blob" />
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl -top-40 -right-20 animate-blob" style={{ animationDelay: "2s" }} />
      </div>

      <Navbar />

      <div className="relative z-10 flex-1 flex">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6 lg:p-10 lg:pl-64">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm font-medium text-gray-500">Good morning!</span>
                </div>
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Dashboard</h1>
                <p className="text-gray-600 mt-2">
                  Welcome back to Khan Electronics. Here's what's happening with your business today.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={exportReport} disabled={loading} className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 font-medium shadow-sm hover:bg-gray-50 hover:shadow-md disabled:opacity-50 transition-all duration-200">
                  <span className="text-lg">📊</span>
                  Export Report
                </button>
                <Link href="/sales" className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200">
                  <span className="text-lg">✨</span>
                  New Sale
                </Link>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4 lg:gap-6 mb-10">
              {statCards.map((card) => {
                return (
                  <Link
                    key={card.label}
                    href={card.href}
                    aria-label={`Open ${card.label.toLowerCase()}`}
                    className="relative rounded-3xl bg-white p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 transition-all duration-300 overflow-hidden group"
                  >
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${card.color} opacity-40 group-hover:opacity-100 transition-opacity duration-300`} />
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg mb-2 ${card.color.replace("from-", "bg-").replace("to-", "/20")} ${card.iconColor}`}>
                        <span className="text-xl">{card.icon}</span>
                      </div>
                    </div>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">{card.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{loading ? "..." : stats[card.value]}</p>
                    <div className="mt-4 h-1 w-8 rounded-full bg-gray-100 group-hover:bg-indigo-500 transition-all duration-300" />
                  </Link>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="rounded-3xl bg-white border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-50">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <span className="text-indigo-600">⚡</span> Quick Actions
                </h2>
              </div>
              <div className="grid md:grid-cols-4 lg:grid-cols-5 gap-0 border-y border-gray-50">
                {quickActions.map((action) => (
                  <Link
                    key={action.name}
                    href={action.href}
                    className={`flex flex-col items-center justify-center gap-2 p-5 border-r border-b border-gray-50 text-sm font-medium transition-all duration-200 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 ${action.color}`}
                  >
                    <span className="text-3xl">{action.icon}</span>
                    {action.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
