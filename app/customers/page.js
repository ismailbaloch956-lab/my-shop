"use client";

import { useEffect, useState } from "react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [initialBalance, setInitialBalance] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/customers", { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setCustomers(data.data);
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    if (!name || !phone || initialBalance === "") return;

    try {
      const res = await fetch("/api/customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          initialBalance: Number(initialBalance),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setCustomers([data.data, ...customers]);
        setName("");
        setPhone("");
        setInitialBalance("");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-b from-emerald-50 to-white">
      <Navbar />

      <section className="px-4 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight mb-4 bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Customers
            </h1>
            <p className="text-gray-600 text-lg">
              Manage your customer contacts and balances.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-emerald-100 p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Customer</h2>
            <form onSubmit={handleAddCustomer} className="grid md:grid-cols-3 gap-6 items-end">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Customer name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Initial Balance
                </label>
                <input
                  type="number"
                  value={initialBalance}
                  onChange={(e) => setInitialBalance(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
              <button
                type="submit"
                className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-emerald-700 transition-colors"
              >
                Add Customer
              </button>
            </form>
          </div>

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-emerald-500 border-t-transparent" />
              <p className="mt-4 text-gray-600">Loading customers...</p>
            </div>
          )}

          {!loading && customers.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Customer List ({customers.length})
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full bg-white rounded-lg shadow-sm border border-emerald-100 overflow-hidden">
                  <thead className="bg-emerald-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Phone</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Balance</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase border-b border-gray-200">Added</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {customers.map((customer) => (
                      <tr key={customer._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 text-gray-900 font-medium">{customer.name}</td>
                        <td className="px-6 py-4 text-gray-600">{customer.phone}</td>
                        <td className="px-6 py-4 text-gray-600 font-mono">
                          PKR {Number(customer.initialBalance).toLocaleString("en-PK")}
                        </td>
                        <td className="px-6 py-4 text-gray-400 text-xs">
                          {new Date(customer.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {!loading && customers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600">No customers yet. Add your first customer above.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
