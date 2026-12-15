"use client";

import { useEffect, useState } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Sidebar from "@/app/components/Sidebar";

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

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="flex-1 flex">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-8 lg:pl-64">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
              <p className="text-gray-600">
                Welcome back to Khan Electronics. Manage your business from here.
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Total Products</p>
                    <p className="text-2xl font-bold text-gray-900">{loading ? "..." : stats.products}</p>
                  </div>
                  <div className="p-3 rounded-full bg-blue-100 text-blue-600">
                    📦
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Total Suppliers</p>
                    <p className="text-2xl font-bold text-gray-900">{loading ? "..." : stats.suppliers}</p>
                  </div>
                  <div className="p-3 rounded-full bg-purple-100 text-purple-600">
                    🏭
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Total Customers</p>
                    <p className="text-2xl font-bold text-gray-900">{loading ? "..." : stats.customers}</p>
                  </div>
                  <div className="p-3 rounded-full bg-emerald-100 text-emerald-600">
                    👥
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Total Sales</p>
                    <p className="text-2xl font-bold text-gray-900">{loading ? "..." : stats.sales}</p>
                  </div>
                  <div className="p-3 rounded-full bg-cyan-100 text-cyan-600">
                    💰
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid md:grid-cols-6 gap-4">
                <a
                  href="/products"
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-gray-200 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200 transition-colors"
                >
                  <span className="text-2xl">📦</span>
                  <span className="text-sm font-medium">Products</span>
                </a>
                <a
                  href="/suppliers"
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-gray-200 text-purple-600 hover:bg-purple-50 hover:border-purple-200 transition-colors"
                >
                  <span className="text-2xl">🏭</span>
                  <span className="text-sm font-medium">Suppliers</span>
                </a>
                <a
                  href="/customers"
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-gray-200 text-emerald-600 hover:bg-emerald-50 hover:border-emerald-200 transition-colors"
                >
                  <span className="text-2xl">👥</span>
                  <span className="text-sm font-medium">Customers</span>
                </a>
                <a
                  href="/purchases"
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-gray-200 text-orange-600 hover:bg-orange-50 hover:border-orange-200 transition-colors"
                >
                  <span className="text-2xl">🛒</span>
                  <span className="text-sm font-medium">Purchases</span>
                </a>
                <a
                  href="/sales"
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-gray-200 text-cyan-600 hover:bg-cyan-50 hover:border-cyan-200 transition-colors"
                >
                  <span className="text-2xl">💰</span>
                  <span className="text-sm font-medium">Sales</span>
                </a>
                <a
                  href="/inventory"
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-gray-200 text-teal-600 hover:bg-teal-50 hover:border-teal-200 transition-colors"
                >
                  <span className="text-2xl">📋</span>
                  <span className="text-sm font-medium">Inventory</span>
                </a>
                <a
                  href="/brands"
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-gray-200 text-amber-600 hover:bg-amber-50 hover:border-amber-200 transition-colors"
                >
                  <span className="text-2xl">🏷️</span>
                  <span className="text-sm font-medium">Brands</span>
                </a>
                <a
                  href="/categories"
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-lg border border-gray-200 text-pink-600 hover:bg-pink-50 hover:border-pink-200 transition-colors"
                >
                  <span className="text-2xl">🏷️</span>
                  <span className="text-sm font-medium">Categories</span>
                </a>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </main>
  );
}
