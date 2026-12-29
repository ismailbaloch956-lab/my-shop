"use client";

import { useEffect, useState } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (mounted && data.success) setProducts(data.data);
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-teal-50 to-white">
      <Navbar />

      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4 bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">
              Inventory
            </h1>
            <p className="text-gray-600 text-lg">
              Track your product stock levels.
            </p>
          </div>

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-teal-500 border-t-transparent" />
              <p className="mt-4 text-gray-600">Loading inventory...</p>
            </div>
          )}

          {!loading && products.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-lg shadow-sm border border-teal-100 overflow-hidden">
                <thead className="bg-teal-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Product</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Category</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Price</th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Stock Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-gray-900 font-medium">{product.name}</td>
                      <td className="px-6 py-4 text-gray-600">{product.category}</td>
                      <td className="px-6 py-4 text-gray-600 font-mono">PKR {Number(product.price).toLocaleString("en-PK")}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-700">
                          In Stock
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && products.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">No products in inventory. Add products first.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
